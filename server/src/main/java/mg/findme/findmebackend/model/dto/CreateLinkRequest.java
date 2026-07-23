package mg.findme.findmebackend.model.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.Map;

public record CreateLinkRequest(
        @NotBlank @Size(max = 120) String title,
        @Size(max = 2048) String url,
        @Size(max = 20) String type,
        Map<String, Object> data
) { }
