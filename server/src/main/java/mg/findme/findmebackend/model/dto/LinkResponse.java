package mg.findme.findmebackend.model.dto;

import java.util.UUID;
import mg.findme.findmebackend.model.entity.Link;

public record LinkResponse(
        UUID id,
        String title,
        String url,
        int position,
        boolean active
) {
    public static LinkResponse from(Link link) {
        return new LinkResponse(link.getId(), link.getTitle(), link.getUrl(), link.getPosition(), link.isActive());
    }
}
