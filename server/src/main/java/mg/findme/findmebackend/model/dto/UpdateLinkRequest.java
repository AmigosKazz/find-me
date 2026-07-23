package mg.findme.findmebackend.model.dto;

import jakarta.validation.constraints.Size;
import java.util.Map;

public record UpdateLinkRequest(
        @Size(max = 120) String title,
        @Size(max = 2048) String url,
        Boolean active,
        Map<String, Object> data
) { }
