package mg.findme.findmebackend.model.dto;

import jakarta.validation.constraints.Size;

public record UpdateLinkRequest(
        @Size(max = 120) String title,
        @Size(max = 2048) String url,
        Boolean active
) { }
