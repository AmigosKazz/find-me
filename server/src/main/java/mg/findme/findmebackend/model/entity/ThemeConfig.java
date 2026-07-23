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

        // wallpaper
        String backgroundType,
        String backgroundColor,
        String backgroundColor2,
        String backgroundImageUrl,
        String backgroundVideoUrl,
        String backgroundEffect,
        String backgroundTint,
        Double backgroundTintStrength,
        Boolean backgroundGrain,
        String pattern,

        // buttons
        String buttonStyle,
        String buttonCorner,
        String buttonShadow,
        String buttonColor,
        String buttonTextColor,

        // text
        String pageFont,
        String titleFont,
        String pageTextColor,
        String titleColor,

        // footer
        Boolean hideBadge,
        String footerColor
) {
    public static ThemeConfig empty() {
        return new ThemeConfig(
                null,
                null, null, null, null, null, null, null, null, null, null,
                null, null, null, null, null,
                null, null, null, null,
                null, null);
    }
}
