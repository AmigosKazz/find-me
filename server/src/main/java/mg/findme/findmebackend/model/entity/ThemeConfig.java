package mg.findme.findmebackend.model.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

/**
 * Per-user public-page theme, persisted as a single JSONB column on {@code users}.
 * Null fields mean "inherit the preset default" — new options can be added here
 * without a database migration.
 */
@JsonIgnoreProperties(ignoreUnknown = true)
public record ThemeConfig(
        String preset,
        String backgroundType,
        String backgroundColor,
        String backgroundImageUrl,
        String accentColor,
        String buttonShape,
        String buttonFill,
        String fontFamily
) { }
