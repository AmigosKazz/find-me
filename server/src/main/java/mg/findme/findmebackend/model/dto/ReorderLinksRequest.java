package mg.findme.findmebackend.model.dto;

import jakarta.validation.constraints.NotEmpty;
import java.util.List;
import java.util.UUID;

public record ReorderLinksRequest(
        @NotEmpty List<UUID> ids
) { }
