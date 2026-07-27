package mg.findme.findmebackend.service;

import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.stream.Collectors;
import mg.findme.findmebackend.exception.InvalidUploadException;
import mg.findme.findmebackend.exception.LinkNotFoundException;
import mg.findme.findmebackend.model.dto.CreateLinkRequest;
import mg.findme.findmebackend.model.dto.LinkResponse;
import mg.findme.findmebackend.model.dto.ReorderLinksRequest;
import mg.findme.findmebackend.model.dto.UpdateLinkRequest;
import mg.findme.findmebackend.model.entity.Link;
import mg.findme.findmebackend.repository.LinkRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class LinkService {

    private final LinkRepository linkRepository;
    private final LinkPreviewService linkPreviewService;

    public LinkService(LinkRepository linkRepository, LinkPreviewService linkPreviewService) {
        this.linkRepository = linkRepository;
        this.linkPreviewService = linkPreviewService;
    }

    public List<LinkResponse> list(UUID userId) {
        return linkRepository.findByUserIdOrderByPositionAsc(userId).stream()
                .map(LinkResponse::from)
                .toList();
    }

    @Transactional
    public LinkResponse create(UUID userId, CreateLinkRequest request) {
        String type = request.type() == null || request.type().isBlank()
                ? "link"
                : request.type().trim();
        if (!TYPES.contains(type)) {
            throw new InvalidUploadException("Unknown content type.");
        }
        Link link = Link.builder()
                .userId(userId)
                .title(request.title().trim())
                .url(resolveUrl(type, request.url()))
                .type(type)
                .data(validateData(type, request.data()))
                .position(linkRepository.maxPosition(userId) + 1)
                .active(true)
                .build();
        return LinkResponse.from(linkRepository.save(link));
    }

    @Transactional
    public LinkResponse update(UUID userId, UUID id, UpdateLinkRequest request) {
        Link link = linkRepository.findByIdAndUserId(id, userId)
                .orElseThrow(LinkNotFoundException::new);
        if (request.title() != null && !request.title().isBlank()) {
            link.setTitle(request.title().trim());
        }
        if (request.url() != null && !request.url().isBlank() && hasUrl(link.getType())) {
            link.setUrl(normalizeUrl(request.url()));
        }
        if (request.data() != null) {
            link.setData(validateData(link.getType(), request.data()));
        }
        if (request.active() != null) {
            link.setActive(request.active());
        }
        return LinkResponse.from(link);
    }

    @Transactional
    public List<LinkResponse> reorder(UUID userId, ReorderLinksRequest request) {
        List<Link> links = linkRepository.findByUserIdOrderByPositionAsc(userId);
        Map<UUID, Link> byId = links.stream()
                .collect(Collectors.toMap(Link::getId, l -> l));
        int position = 0;
        for (UUID id : request.ids()) {
            Link link = byId.get(id);
            if (link == null) {
                throw new LinkNotFoundException();
            }
            link.setPosition(position++);
        }
        return links.stream()
                .sorted(Comparator.comparingInt(Link::getPosition))
                .map(LinkResponse::from)
                .toList();
    }

    @Transactional
    public void delete(UUID userId, UUID id) {
        Link link = linkRepository.findByIdAndUserId(id, userId)
                .orElseThrow(LinkNotFoundException::new);
        linkRepository.delete(link);
    }

    private static final Set<String> TYPES = Set.of("link", "gallery", "booking", "map");

    private boolean hasUrl(String type) {
        return "link".equals(type) || "booking".equals(type);
    }

    private static boolean isMapsUrl(String address) {
        String a = address.toLowerCase();
        if (!a.matches("(?i)^https?://.*")) {
            return false;
        }
        return a.contains("maps.app.goo.gl")
                || a.contains("goo.gl/maps")
                || (a.contains("google.") && a.contains("/maps"));
    }

    private String resolveUrl(String type, String url) {
        if (!hasUrl(type)) {
            return null;
        }
        if (url == null || url.isBlank()) {
            throw new InvalidUploadException("URL is required.");
        }
        return normalizeUrl(url);
    }

    private Map<String, Object> validateData(String type, Map<String, Object> data) {
        switch (type) {
            case "gallery": {
                Object raw = data == null ? null : data.get("images");
                if (!(raw instanceof List<?> list) || list.isEmpty()) {
                    throw new InvalidUploadException("Add at least one photo to the gallery.");
                }
                if (list.size() > 10) {
                    throw new InvalidUploadException("A gallery can have at most 10 photos.");
                }
                List<String> images = list.stream().map(o -> {
                    if (!(o instanceof String s) || !s.matches("(?i)^https://.{1,2040}")) {
                        throw new InvalidUploadException("Invalid gallery image URL.");
                    }
                    return s;
                }).toList();
                return Map.of("images", images);
            }
            case "map": {
                Object raw = data == null ? null : data.get("address");
                if (!(raw instanceof String address) || address.isBlank()) {
                    throw new InvalidUploadException("An address is required for a map block.");
                }
                if (address.trim().length() > 500) {
                    throw new InvalidUploadException("Address is too long.");
                }
                String value = address.trim();
                // A pasted Google Maps link can't be embedded directly — resolve full URLs
                // to place/coordinates the Maps embed understands. Short links
                // (maps.app.goo.gl) can't be resolved server-side, so guide the user.
                if (isMapsUrl(value)) {
                    String resolved = linkPreviewService.resolveMapAddress(value);
                    if (resolved == null || resolved.isBlank()) {
                        throw new InvalidUploadException(
                                "This Google Maps link can't be embedded. Open it, then copy the full "
                                        + "map URL from the address bar — or just type the address or place name.");
                    }
                    value = resolved.length() > 500 ? resolved.substring(0, 500) : resolved;
                }
                return Map.of("address", value);
            }
            case "link": {
                Map<String, Object> out = new HashMap<>();
                Object rawThumb = data == null ? null : data.get("thumbnail");
                if (rawThumb != null) {
                    if (!(rawThumb instanceof String s) || !s.matches("(?i)^https://.{1,2040}")) {
                        throw new InvalidUploadException("Invalid thumbnail URL.");
                    }
                    out.put("thumbnail", rawThumb);
                }
                Object rawSubtitle = data == null ? null : data.get("subtitle");
                if (rawSubtitle instanceof String subtitle && !subtitle.isBlank()) {
                    String trimmed = subtitle.trim();
                    out.put("subtitle", trimmed.length() > 120 ? trimmed.substring(0, 120) : trimmed);
                }
                return out.isEmpty() ? null : out;
            }
            default:
                return null;
        }
    }

    private String normalizeUrl(String raw) {
        String url = raw.trim();
        if (url.startsWith("mailto:") || url.startsWith("tel:")) {
            return url;
        }
        if (!url.matches("(?i)^https?://.*")) {
            url = "https://" + url;
        }
        if (url.length() > 2048) {
            throw new InvalidUploadException("URL is too long.");
        }
        return url;
    }
}
