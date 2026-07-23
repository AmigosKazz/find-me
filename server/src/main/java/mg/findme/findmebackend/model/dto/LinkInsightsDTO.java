package mg.findme.findmebackend.model.dto;

import java.util.List;
import java.util.UUID;

/** Analytics scoped to a single link. */
public record LinkInsightsDTO(
        UUID linkId,
        String title,
        String url,
        String from,
        String to,
        String granularity,
        InsightsSummary summary,
        List<TrendPoint> trend,
        List<CategoryCount> countries,
        List<CategoryCount> devices,
        List<CategoryCount> browsers,
        List<CategoryCount> referrers,
        List<HeatPoint> heatmap
) { }
