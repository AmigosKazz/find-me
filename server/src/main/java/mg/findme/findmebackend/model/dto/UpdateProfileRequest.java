package mg.findme.findmebackend.model.dto;

import jakarta.validation.constraints.Size;
import java.util.Map;
import mg.findme.findmebackend.model.entity.ThemeConfig;
import mg.findme.findmebackend.model.enums.ProfileType;

public record UpdateProfileRequest(
        @Size(max = 30) String displayName,
        @Size(max = 160) String bio,
        Map<String, String> socials,
        ThemeConfig theme,
        ProfileType profileType,
        Map<String, Object> templateData
) { }
