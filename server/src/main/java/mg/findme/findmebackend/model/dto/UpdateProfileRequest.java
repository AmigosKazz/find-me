package mg.findme.findmebackend.model.dto;

import jakarta.validation.constraints.Size;

public record UpdateProfileRequest(
        @Size(max = 30) String displayName,
        @Size(max = 160) String bio
) { }
