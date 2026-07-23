package mg.findme.findmebackend.model.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

/** Analytics event kind: a profile view or a link click. */
public enum EventType {
    VIEW,
    CLICK;

    @JsonValue
    public String toJson() {
        return name().toLowerCase();
    }

    @JsonCreator
    public static EventType fromJson(String value) {
        return valueOf(value.trim().toUpperCase());
    }
}
