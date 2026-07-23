package mg.findme.findmebackend.model.dto;

import java.util.List;

/** Aggregated activity across all of a user's links. */
public record GlobalInsightsDTO(
        String from,
        String to,
        String granularity,
        InsightsSummary summary,
        List<TrendPoint> trend,
        List<VisitorTrendPoint> visitorTrend,
        List<LinkRankItem> topLinks,
        List<CategoryCount> countries,
        List<CategoryCount> devices,
        List<CategoryCount> browsers,
        List<CategoryCount> referrers,
        List<HeatPoint> heatmap
) { }
