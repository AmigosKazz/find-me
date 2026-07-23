package mg.findme.findmebackend.model.enums;

import com.fasterxml.jackson.annotation.JsonCreator;
import com.fasterxml.jackson.annotation.JsonValue;

/** Public page template, chosen at signup or from the design tab. */
public enum ProfileType {
    CLASSIC,
    DEVELOPER,
    CREATOR,
    PHOTOGRAPHER,
    COACH,
    VIDEO_EDITOR,
    SELLER,
    RESTAURANT;

    @JsonValue
    public String toJson() {
        return name().toLowerCase().replace('_', '-');
    }

    @JsonCreator
    public static ProfileType fromJson(String value) {
        if (value == null || value.isBlank()) {
            return CLASSIC;
        }
        return valueOf(value.trim().toUpperCase().replace('-', '_'));
    }
}
