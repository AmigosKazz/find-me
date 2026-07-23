package mg.findme.findmebackend.service;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;
import java.time.Instant;
import java.util.UUID;
import mg.findme.findmebackend.model.entity.LinkEvent;
import mg.findme.findmebackend.model.enums.EventType;
import mg.findme.findmebackend.repository.LinkEventRepository;
import mg.findme.findmebackend.repository.LinkRepository;
import mg.findme.findmebackend.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

/** Records profile-view and link-click events off the request thread. */
@Service
public class TrackingService {

    private static final Logger log = LoggerFactory.getLogger(TrackingService.class);

    private final LinkEventRepository linkEventRepository;
    private final UserRepository userRepository;
    private final LinkRepository linkRepository;

    public TrackingService(LinkEventRepository linkEventRepository,
                           UserRepository userRepository,
                           LinkRepository linkRepository) {
        this.linkEventRepository = linkEventRepository;
        this.userRepository = userRepository;
        this.linkRepository = linkRepository;
    }

    /**
     * Persist one event. Runs async so the visitor's page never waits on analytics.
     * All request-scoped values are passed as plain strings — never the request itself.
     */
    @Async
    public void record(String username, UUID linkId, EventType type,
                       String ip, String userAgent, String country, String referer) {
        try {
            var userOpt = userRepository.findByUsername(username);
            if (userOpt.isEmpty()) {
                return;
            }
            UUID userId = userOpt.get().getId();

            UUID resolvedLinkId = null;
            if (type == EventType.CLICK && linkId != null
                    && linkRepository.findByIdAndUserId(linkId, userId).isPresent()) {
                resolvedLinkId = linkId;
            }

            LinkEvent event = LinkEvent.builder()
                    .userId(userId)
                    .linkId(resolvedLinkId)
                    .type(type)
                    .visitorHash(visitorHash(ip, userAgent, userId))
                    .country(normalizeCountry(country))
                    .device(detectDevice(userAgent))
                    .browser(detectBrowser(userAgent))
                    .referrer(refererHost(referer))
                    .occurredAt(Instant.now())
                    .build();
            linkEventRepository.save(event);
        } catch (RuntimeException e) {
            // Analytics must never break the visitor experience.
            log.warn("Failed to record {} event for {}: {}", type, username, e.getMessage());
        }
    }

    private static String visitorHash(String ip, String userAgent, UUID userId) {
        String raw = (ip == null ? "" : ip) + "|" + (userAgent == null ? "" : userAgent) + "|" + userId;
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            byte[] digest = md.digest(raw.getBytes(StandardCharsets.UTF_8));
            StringBuilder sb = new StringBuilder(64);
            for (byte b : digest) {
                sb.append(Character.forDigit((b >> 4) & 0xF, 16));
                sb.append(Character.forDigit(b & 0xF, 16));
            }
            return sb.toString();
        } catch (NoSuchAlgorithmException e) {
            return Integer.toHexString(raw.hashCode());
        }
    }

    private static String normalizeCountry(String country) {
        if (country == null || country.isBlank() || country.length() != 2 || "XX".equalsIgnoreCase(country)) {
            return null;
        }
        return country.toUpperCase();
    }

    private static String detectDevice(String ua) {
        if (ua == null || ua.isBlank()) {
            return "Unknown";
        }
        String s = ua.toLowerCase();
        if (s.contains("ipad") || s.contains("tablet")) {
            return "Tablet";
        }
        if (s.contains("mobi") || s.contains("iphone") || s.contains("android")) {
            return "Mobile";
        }
        return "Desktop";
    }

    private static String detectBrowser(String ua) {
        if (ua == null || ua.isBlank()) {
            return "Unknown";
        }
        String s = ua.toLowerCase();
        if (s.contains("edg/") || s.contains("edga") || s.contains("edgios")) {
            return "Edge";
        }
        if (s.contains("opr/") || s.contains("opera")) {
            return "Opera";
        }
        if (s.contains("firefox") || s.contains("fxios")) {
            return "Firefox";
        }
        if (s.contains("chrome") || s.contains("crios")) {
            return "Chrome";
        }
        if (s.contains("safari")) {
            return "Safari";
        }
        return "Other";
    }

    private static String refererHost(String referer) {
        if (referer == null || referer.isBlank()) {
            return null;
        }
        try {
            String host = java.net.URI.create(referer).getHost();
            if (host == null) {
                return null;
            }
            return host.startsWith("www.") ? host.substring(4) : host;
        } catch (IllegalArgumentException e) {
            return null;
        }
    }
}
