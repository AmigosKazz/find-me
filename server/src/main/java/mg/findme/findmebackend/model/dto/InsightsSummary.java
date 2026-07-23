package mg.findme.findmebackend.model.dto;

/** Headline KPIs for a date range. */
public record InsightsSummary(
        long views,
        long clicks,
        long uniqueVisitors,
        long returningVisitors,
        double ctr
) {
    public static InsightsSummary of(long views, long clicks, long unique, long returning) {
        double ctr = views == 0 ? 0.0 : Math.round((clicks * 10000.0) / views) / 100.0;
        return new InsightsSummary(views, clicks, unique, returning, ctr);
    }
}
