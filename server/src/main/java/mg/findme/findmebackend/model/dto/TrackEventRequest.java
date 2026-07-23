package mg.findme.findmebackend.model.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.UUID;
import mg.findme.findmebackend.model.enums.EventType;

/** Public tracking beacon payload from a visited profile page. */
public record TrackEventRequest(
        @NotBlank @Size(max = 30) String username,
        UUID linkId,
        EventType type
) { }
