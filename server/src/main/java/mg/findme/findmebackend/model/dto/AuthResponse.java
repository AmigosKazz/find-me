package mg.findme.findmebackend.model.dto;

import java.util.Map;
import java.util.UUID;
import mg.findme.findmebackend.model.entity.ThemeConfig;
import mg.findme.findmebackend.model.enums.ProfileType;
import mg.findme.findmebackend.model.enums.Role;

public record AuthResponse(
        String token,
        UserInfo user
) {
    public record UserInfo(
            UUID id,
            String email,
            String username,
            Role role,
            String displayName,
            String bio,
            String avatarUrl,
            Map<String, String> socials,
            ThemeConfig theme,
            ProfileType profileType,
            Map<String, Object> templateData
    ) { }
}
