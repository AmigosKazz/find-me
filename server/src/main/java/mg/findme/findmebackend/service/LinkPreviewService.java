package mg.findme.findmebackend.service;

import java.io.IOException;
import java.net.InetAddress;
import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import mg.findme.findmebackend.model.dto.LinkPreviewResponse;
import org.jsoup.Connection;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

/**
 * Fetches a pasted URL, extracts its Open Graph / Twitter Card metadata and
 * re-hosts the preview image on R2 so the stored thumbnail is a stable https URL.
 *
 * <p>The target URL is attacker-controlled, so every request (including image
 * downloads and each redirect hop) is validated against an SSRF allow-list:
 * only http/https on ports 80/443 toward public IP addresses are permitted.
 * Any failure degrades gracefully to an empty preview — the caller keeps its
 * manual fallbacks (e.g. uploading a thumbnail by hand for Facebook/Instagram).
 */
@Service
public class LinkPreviewService {

    private static final Logger log = LoggerFactory.getLogger(LinkPreviewService.class);

    private static final String USER_AGENT =
            "Mozilla/5.0 (compatible; find-me-unfurl/1.0; +https://find-me)";
    private static final int TIMEOUT_MS = 5000;
    private static final int MAX_HTML_BYTES = 1_500_000;
    private static final int MAX_REDIRECTS = 3;
    private static final int MAX_URL_LENGTH = 2048;

    private final MediaStorageService mediaStorageService;

    public LinkPreviewService(MediaStorageService mediaStorageService) {
        this.mediaStorageService = mediaStorageService;
    }

    public LinkPreviewResponse preview(UUID userId, String rawUrl) {
        String url = normalize(rawUrl);
        if (url == null) {
            return LinkPreviewResponse.empty();
        }
        try {
            Connection.Response resp = fetch(url, false);
            String contentType = resp.contentType();
            if (resp.statusCode() != 200
                    || contentType == null
                    || !(contentType.contains("text/html") || contentType.contains("application/xhtml"))) {
                return LinkPreviewResponse.empty();
            }
            Document doc = resp.parse();
            String finalUrl = resp.url().toString();

            String title = clean(firstNonBlank(
                    ogContent(doc, "og:title"), ogContent(doc, "twitter:title"), doc.title()), 120);
            String description = clean(firstNonBlank(
                    ogContent(doc, "og:description"), ogContent(doc, "twitter:description"),
                    ogContent(doc, "description")), 300);
            String siteName = clean(ogContent(doc, "og:site_name"), 120);

            String rawImage = firstNonBlank(
                    ogContent(doc, "og:image"), ogContent(doc, "og:image:url"),
                    ogContent(doc, "twitter:image"), ogContent(doc, "twitter:image:src"),
                    productImageFallback(doc));
            String image = null;
            if (rawImage != null) {
                String absolute = toAbsolute(finalUrl, rawImage);
                if (absolute != null) {
                    image = rehostImage(userId, absolute);
                }
            }

            String subtitle = buildSubtitle(doc, finalUrl, siteName);
            String price = extractPrice(doc, hostOf(finalUrl));
            return new LinkPreviewResponse(title, description, image, siteName, subtitle, price);
        } catch (BlockedUrlException e) {
            log.debug("Blocked unfurl target {}: {}", url, e.getMessage());
            return LinkPreviewResponse.empty();
        } catch (Exception e) {
            log.debug("Failed to unfurl {}: {}", url, e.toString());
            return LinkPreviewResponse.empty();
        }
    }

    /**
     * Resolves a Google Maps URL (incl. short {@code maps.app.goo.gl} links) into a
     * value the free Maps embed can render: the place name/address, else "lat,lng"
     * coordinates parsed from the resolved URL. Returns null when unresolvable — the
     * caller then keeps the original address.
     */
    public String resolveMapAddress(String rawUrl) {
        String url = normalize(rawUrl);
        if (url == null) {
            return null;
        }
        // Full Maps URLs carry the location in the URL itself (coordinates or /place/),
        // so we parse them offline — reliable and instant. Short links
        // (maps.app.goo.gl) hide it behind a JavaScript interstitial that can't be
        // resolved server-side without a headless browser, so they return null here
        // and the caller guides the user to paste the full link or an address.
        String coords = coordsFromUrl(url);
        if (coords != null) {
            return coords;
        }
        return clean(placeFromUrl(url), 120);
    }

    /** Extracts "lat,lng" from a Maps URL: "!3d..!4d.." marker, "@lat,lng" viewport, or a q=/ll= param. */
    private static String coordsFromUrl(String url) {
        Matcher marker = Pattern.compile("!3d(-?\\d+\\.\\d+)!4d(-?\\d+\\.\\d+)").matcher(url);
        if (marker.find()) {
            return marker.group(1) + "," + marker.group(2);
        }
        Matcher viewport = Pattern.compile("@(-?\\d+\\.\\d+),(-?\\d+\\.\\d+)").matcher(url);
        if (viewport.find()) {
            return viewport.group(1) + "," + viewport.group(2);
        }
        Matcher query = Pattern.compile("[?&](?:q|ll|center|daddr|destination)=(-?\\d+\\.\\d+),(-?\\d+\\.\\d+)")
                .matcher(url);
        if (query.find()) {
            return query.group(1) + "," + query.group(2);
        }
        return null;
    }

    /** Downloads a remote image (SSRF-checked) and re-uploads it to R2, or null on any failure. */
    private String rehostImage(UUID userId, String imageUrl) {
        try {
            Connection.Response resp = fetch(imageUrl, true);
            if (resp.statusCode() != 200) {
                return null;
            }
            String contentType = resp.contentType();
            if (contentType != null) {
                contentType = contentType.split(";")[0].trim().toLowerCase();
            }
            if ("image/jpg".equals(contentType)) {
                contentType = "image/jpeg";
            }
            if (!mediaStorageService.isSupportedImageType(contentType)) {
                return null;
            }
            byte[] bytes = resp.bodyAsBytes();
            if (bytes.length == 0 || bytes.length > mediaStorageService.maxImageBytes()) {
                return null;
            }
            return mediaStorageService.uploadImageBytes(userId, bytes, contentType, "unfurl");
        } catch (Exception e) {
            log.debug("Failed to re-host preview image {}: {}", imageUrl, e.toString());
            return null;
        }
    }

    /** Fetches a URL, manually following (and re-validating) up to {@link #MAX_REDIRECTS} redirects. */
    private Connection.Response fetch(String url, boolean binary) throws IOException {
        String current = url;
        for (int hop = 0; hop <= MAX_REDIRECTS; hop++) {
            URI uri = URI.create(current);
            assertFetchable(uri);
            Connection.Response resp = Jsoup.connect(current)
                    .userAgent(USER_AGENT)
                    .header("Accept", binary
                            ? "image/*"
                            : "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8")
                    .timeout(TIMEOUT_MS)
                    .maxBodySize(binary ? (int) (mediaStorageService.maxImageBytes() + 1024) : MAX_HTML_BYTES)
                    .followRedirects(false)
                    .ignoreHttpErrors(true)
                    .ignoreContentType(binary)
                    .execute();
            int code = resp.statusCode();
            if (code >= 300 && code < 400) {
                String location = resp.header("Location");
                if (location == null || location.isBlank()) {
                    return resp;
                }
                current = uri.resolve(location).toString();
                continue;
            }
            return resp;
        }
        throw new IOException("Too many redirects");
    }

    // -------- SSRF guard --------

    private void assertFetchable(URI uri) {
        String scheme = uri.getScheme();
        if (scheme == null || !(scheme.equalsIgnoreCase("http") || scheme.equalsIgnoreCase("https"))) {
            throw new BlockedUrlException("scheme not allowed");
        }
        int port = uri.getPort();
        if (port != -1 && port != 80 && port != 443) {
            throw new BlockedUrlException("port not allowed");
        }
        String host = uri.getHost();
        if (host == null || host.isBlank()) {
            throw new BlockedUrlException("missing host");
        }
        try {
            for (InetAddress address : InetAddress.getAllByName(host)) {
                if (isBlockedAddress(address)) {
                    throw new BlockedUrlException("private or reserved address");
                }
            }
        } catch (IOException e) {
            throw new BlockedUrlException("host resolution failed");
        }
    }

    private static boolean isBlockedAddress(InetAddress address) {
        if (address.isAnyLocalAddress() || address.isLoopbackAddress() || address.isLinkLocalAddress()
                || address.isSiteLocalAddress() || address.isMulticastAddress()) {
            return true;
        }
        byte[] b = address.getAddress();
        if (b.length == 16 && (b[0] & 0xfe) == 0xfc) {
            return true; // IPv6 unique local fc00::/7
        }
        if (b.length == 4 && (b[0] & 0xff) == 100 && (b[1] & 0xc0) == 0x40) {
            return true; // IPv4 CGNAT 100.64.0.0/10
        }
        return false;
    }

    private static final class BlockedUrlException extends RuntimeException {
        BlockedUrlException(String message) {
            super(message);
        }
    }

    // -------- parsing helpers --------

    private static String ogContent(Document doc, String key) {
        Element el = doc.selectFirst("meta[property=\"" + key + "\"]");
        if (el == null) {
            el = doc.selectFirst("meta[name=\"" + key + "\"]");
        }
        if (el == null) {
            return null;
        }
        String content = el.attr("content").trim();
        return content.isEmpty() ? null : content;
    }

    private static String firstNonBlank(String... values) {
        for (String v : values) {
            if (v != null && !v.isBlank()) {
                return v;
            }
        }
        return null;
    }

    private static String clean(String value, int max) {
        if (value == null) {
            return null;
        }
        String cleaned = value.replaceAll("\\s+", " ").trim();
        if (cleaned.isEmpty()) {
            return null;
        }
        return cleaned.length() > max ? cleaned.substring(0, max).trim() : cleaned;
    }

    // -------- product image fallback (pages without Open Graph tags, e.g. Amazon) --------

    /**
     * Finds the main product image on a page that exposes no {@code og:image} —
     * notably Amazon, which ships zero Open Graph tags but renders the hero image
     * in {@code #landingImage}. Prefers the high-res {@code data-old-hires} source,
     * then the dynamic-image map, then the plain {@code src}. Null when nothing matches.
     */
    private static String productImageFallback(Document doc) {
        Element img = doc.selectFirst("#landingImage");
        if (img == null) {
            img = doc.selectFirst("#imgTagWrapperId img");
        }
        if (img == null) {
            img = doc.selectFirst("#main-image, img#main-image");
        }
        if (img == null) {
            return null;
        }
        String src = firstNonBlank(
                attrOrNull(img, "data-old-hires"),
                firstDynamicImage(attrOrNull(img, "data-a-dynamic-image")),
                attrOrNull(img, "src"));
        return (src != null && src.startsWith("http")) ? src : null;
    }

    private static String attrOrNull(Element el, String attr) {
        if (!el.hasAttr(attr)) {
            return null;
        }
        String value = el.attr(attr).trim();
        return value.isEmpty() ? null : value;
    }

    /** First https URL inside Amazon's {@code data-a-dynamic-image} JSON map. */
    private static String firstDynamicImage(String json) {
        if (json == null || json.isBlank()) {
            return null;
        }
        Matcher m = Pattern.compile("https?://[^\"\\\\\\s]+").matcher(json);
        return m.find() ? m.group() : null;
    }

    // -------- price (shop links: Amazon, Shopify, generic product pages) --------

    private static final Pattern JSONLD_PRICE =
            Pattern.compile("\"price\"\\s*:\\s*\"?([0-9]+(?:[.,][0-9]+)?)\"?");
    private static final Pattern JSONLD_CURRENCY =
            Pattern.compile("\"priceCurrency\"\\s*:\\s*\"([A-Za-z]{3})\"");

    /**
     * Best-effort product price for a pasted shop link. Tries, in order: Open Graph /
     * product price meta tags, JSON-LD {@code offers.price}, an {@code itemprop=price}
     * element, then Amazon's {@code .a-offscreen} price span. Returns null when the page
     * hides the price behind JavaScript or bot-blocks the fetch — the caller then keeps
     * the price field as manual entry.
     */
    private static String extractPrice(Document doc, String host) {
        String currency = firstNonBlank(
                ogContent(doc, "product:price:currency"), ogContent(doc, "og:price:currency"));
        String amount = firstNonBlank(
                ogContent(doc, "product:price:amount"), ogContent(doc, "og:price:amount"),
                ogContent(doc, "product:price"));
        String formatted = formatPrice(amount, currency);
        if (formatted != null) {
            return formatted;
        }

        String jsonLd = jsonLdPrice(doc);
        if (jsonLd != null) {
            return jsonLd;
        }

        Element itemprop = doc.selectFirst("[itemprop=price]");
        if (itemprop != null) {
            String p = itemprop.hasAttr("content") ? itemprop.attr("content") : itemprop.text();
            formatted = formatPrice(p, currency);
            if (formatted != null) {
                return formatted;
            }
        }

        if (host != null && host.contains("amazon.")) {
            Element off = doc.selectFirst("span.a-price span.a-offscreen");
            if (off == null) {
                off = doc.selectFirst("span.a-offscreen");
            }
            if (off != null) {
                return clean(off.text(), 40);
            }
        }
        return null;
    }

    private static String jsonLdPrice(Document doc) {
        for (Element script : doc.select("script[type=application/ld+json]")) {
            String data = script.data();
            if (data == null || data.isBlank()) {
                continue;
            }
            Matcher m = JSONLD_PRICE.matcher(data);
            if (m.find()) {
                Matcher c = JSONLD_CURRENCY.matcher(data);
                String formatted = formatPrice(m.group(1), c.find() ? c.group(1) : null);
                if (formatted != null) {
                    return formatted;
                }
            }
        }
        return null;
    }

    /**
     * Combines a numeric amount with its currency into a short display string ("$31.94").
     * When the amount already carries a symbol or currency code it's returned cleaned as-is.
     */
    private static String formatPrice(String amount, String currency) {
        String value = clean(amount, 40);
        if (value == null) {
            return null;
        }
        if (value.matches(".*[^0-9.,\\s].*")) {
            return value; // already formatted (has a symbol or letters)
        }
        String symbol = currencySymbol(currency);
        if (symbol != null) {
            return symbol + value;
        }
        return currency != null ? currency + " " + value : value;
    }

    private static String currencySymbol(String currency) {
        if (currency == null) {
            return null;
        }
        return switch (currency.toUpperCase()) {
            case "USD", "CAD", "AUD", "NZD" -> "$";
            case "EUR" -> "\u20ac";
            case "GBP" -> "\u00a3";
            case "JPY", "CNY" -> "\u00a5";
            case "INR" -> "\u20b9";
            default -> null;
        };
    }

    // -------- subtitle ("type · author") --------

    /**
     * A concise "type · author" line for the link, built from platform metadata:
     * Spotify exposes it via Open Graph music tags ("Song · Temper City"), YouTube
     * via its schema.org author itemprop ("Video · Channel Name"). Other sites fall
     * back to their og:site_name.
     */
    private static String buildSubtitle(Document doc, String finalUrl, String siteName) {
        String host = hostOf(finalUrl);
        if (host == null) {
            return siteName;
        }
        if (host.contains("spotify.")) {
            return firstNonBlank(spotifySubtitle(doc), siteName);
        }
        if (host.contains("youtube.") || host.contains("youtu.be")) {
            return firstNonBlank(youtubeSubtitle(doc), siteName);
        }
        if (isGoogleMaps(host, finalUrl)) {
            return firstNonBlank(mapsSubtitle(doc, finalUrl), siteName);
        }
        return siteName;
    }

    private static boolean isGoogleMaps(String host, String finalUrl) {
        return host.equals("maps.app.goo.gl")
                || (host.equals("goo.gl") && finalUrl.contains("/maps"))
                || (host.contains("google.") && finalUrl.contains("/maps"));
    }

    /** Place name / address for a Google Maps link, shown with a pin icon (no type prefix). */
    private static String mapsSubtitle(Document doc, String finalUrl) {
        String title = clean(ogContent(doc, "og:title"), 80);
        if (title != null && !title.equalsIgnoreCase("Google Maps")) {
            return title;
        }
        return clean(placeFromUrl(finalUrl), 80);
    }

    /** Extracts the human-readable place segment from a {@code .../maps/place/<name>/...} URL. */
    private static String placeFromUrl(String url) {
        try {
            String path = URI.create(url).getPath();
            if (path == null) {
                return null;
            }
            int i = path.indexOf("/place/");
            if (i < 0) {
                return null;
            }
            String segment = path.substring(i + "/place/".length());
            int slash = segment.indexOf('/');
            if (slash >= 0) {
                segment = segment.substring(0, slash);
            }
            return URLDecoder.decode(segment, StandardCharsets.UTF_8).trim();
        } catch (Exception e) {
            return null;
        }
    }

    private static String spotifySubtitle(Document doc) {
        String label = musicTypeLabel(ogContent(doc, "og:type"));
        String author = clean(firstNonBlank(
                ogContent(doc, "music:musician_description"),
                firstSegment(ogContent(doc, "og:description"))), 80);
        return combine(label, author);
    }

    private static String youtubeSubtitle(Document doc) {
        String channel = clean(firstNonBlank(
                itempropContent(doc, "[itemprop=author] [itemprop=name]"),
                itempropContent(doc, "link[itemprop=name]")), 80);
        if (channel == null) {
            return null; // fall back to og:site_name ("YouTube")
        }
        return combine(videoTypeLabel(ogContent(doc, "og:type")), channel);
    }

    private static String combine(String label, String author) {
        if (label != null && author != null) {
            return label + " \u00b7 " + author;
        }
        return label != null ? label : author;
    }

    private static String hostOf(String url) {
        try {
            String host = URI.create(url).getHost();
            return host == null ? null : host.toLowerCase();
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    private static String musicTypeLabel(String ogType) {
        if (ogType == null) {
            return null;
        }
        return switch (ogType.toLowerCase()) {
            case "music.song" -> "Song";
            case "music.album" -> "Album";
            case "music.playlist" -> "Playlist";
            case "music.musician", "profile" -> "Artist";
            case "music.radio_station" -> "Radio";
            default -> null;
        };
    }

    private static String videoTypeLabel(String ogType) {
        if (ogType != null && ogType.equalsIgnoreCase("profile")) {
            return "Channel";
        }
        return "Video";
    }

    /** Reads the {@code content} attribute (or text) of the first element matching {@code selector}. */
    private static String itempropContent(Document doc, String selector) {
        Element el = doc.selectFirst(selector);
        if (el == null) {
            return null;
        }
        String content = el.hasAttr("content") ? el.attr("content").trim() : el.text().trim();
        return content.isEmpty() ? null : content;
    }

    /** First "·"-delimited segment of a description like "Temper City · Song · 2019". */
    private static String firstSegment(String value) {
        if (value == null) {
            return null;
        }
        int idx = value.indexOf('\u00b7');
        return idx > 0 ? value.substring(0, idx) : value;
    }

    private static String normalize(String rawUrl) {
        if (rawUrl == null) {
            return null;
        }
        String url = rawUrl.trim();
        if (url.isEmpty() || url.length() > MAX_URL_LENGTH) {
            return null;
        }
        if (!url.matches("(?i)^https?://.*")) {
            url = "https://" + url;
        }
        try {
            URI uri = URI.create(url);
            if (uri.getHost() == null) {
                return null;
            }
            return url;
        } catch (IllegalArgumentException e) {
            return null;
        }
    }

    private static String toAbsolute(String baseUrl, String maybeRelative) {
        try {
            return URI.create(baseUrl).resolve(maybeRelative).toString();
        } catch (IllegalArgumentException e) {
            return null;
        }
    }
}
