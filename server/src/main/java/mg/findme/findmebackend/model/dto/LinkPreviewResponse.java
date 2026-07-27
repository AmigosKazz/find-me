package mg.findme.findmebackend.model.dto;

/**
 * Open Graph / link-unfurl metadata for a pasted URL. Any field may be null when
 * the target page omits it or is unreachable — the frontend treats nulls as
 * "no preview" and keeps its manual fallbacks.
 */
public record LinkPreviewResponse(
        String title,
        String description,
        String image,
        String siteName,
        /** A short "type · author" line for the link (e.g. "Song · Temper City"), or null. */
        String subtitle,
        /** A display-ready product price for shop links (e.g. "$31.94"), or null. */
        String price
) {
    public static LinkPreviewResponse empty() {
        return new LinkPreviewResponse(null, null, null, null, null, null);
    }
}
