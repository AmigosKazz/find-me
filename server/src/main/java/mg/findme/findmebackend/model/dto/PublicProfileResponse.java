package mg.findme.findmebackend.model.dto;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import mg.findme.findmebackend.model.entity.Link;
import mg.findme.findmebackend.model.entity.ThemeConfig;
import mg.findme.findmebackend.model.entity.User;
import mg.findme.findmebackend.model.enums.ProfileType;

public record PublicProfileResponse(
        String username,
        String displayName,
        String bio,
        String avatarUrl,
        Map<String, String> socials,
        ThemeConfig theme,
        ProfileType profileType,
        Map<String, Object> templateData,
        List<PublicLink> links
) {
    public record PublicLink(UUID id, String title, String url, String type, Map<String, Object> data) {
        static PublicLink from(Link link) {
            return new PublicLink(link.getId(), link.getTitle(), link.getUrl(), link.getType(), link.getData());
        }
    }

    public static PublicProfileResponse from(User user, List<Link> links) {
        return new PublicProfileResponse(
                user.getUsername(),
                user.getDisplayName(),
                user.getBio(),
                user.getAvatarUrl(),
                user.getSocials(),
                user.getTheme(),
                user.getProfileType(),
                user.getTemplateData(),
                links.stream().map(PublicLink::from).toList()
        );
    }
}
