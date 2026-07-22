package mg.findme.findmebackend.service;

import java.util.Comparator;
import java.util.List;
import java.util.Map;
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

    public LinkService(LinkRepository linkRepository) {
        this.linkRepository = linkRepository;
    }

    public List<LinkResponse> list(UUID userId) {
        return linkRepository.findByUserIdOrderByPositionAsc(userId).stream()
                .map(LinkResponse::from)
                .toList();
    }

    @Transactional
    public LinkResponse create(UUID userId, CreateLinkRequest request) {
        Link link = Link.builder()
                .userId(userId)
                .title(request.title().trim())
                .url(normalizeUrl(request.url()))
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
        if (request.url() != null && !request.url().isBlank()) {
            link.setUrl(normalizeUrl(request.url()));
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
