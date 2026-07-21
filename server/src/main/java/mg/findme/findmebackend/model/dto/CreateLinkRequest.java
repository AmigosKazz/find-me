package mg.findme.findmebackend.model.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateLinkRequest(
        @NotBlank @Size(max = 120) String title,
        @NotBlank @Size(max = 2048) String url
) { }
