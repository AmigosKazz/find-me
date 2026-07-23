package mg.findme.findmebackend.service;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.stream.Collectors;
import mg.findme.findmebackend.exception.LinkNotFoundException;
import mg.findme.findmebackend.model.dto.CategoryCount;
import mg.findme.findmebackend.model.dto.GlobalInsightsDTO;
import mg.findme.findmebackend.model.dto.HeatPoint;
import mg.findme.findmebackend.model.dto.InsightsSummary;
import mg.findme.findmebackend.model.dto.LinkInsightsDTO;
import mg.findme.findmebackend.model.dto.LinkRankItem;
import mg.findme.findmebackend.model.dto.TrendPoint;
import mg.findme.findmebackend.model.dto.VisitorTrendPoint;
import mg.findme.findmebackend.model.entity.Link;
import mg.findme.findmebackend.model.enums.EventType;
import mg.findme.findmebackend.repository.LinkEventRepository;
import mg.findme.findmebackend.repository.LinkRepository;
import mg.findme.findmebackend.repository.projection.HeatCell;
import mg.findme.findmebackend.repository.projection.LabelCount;
import mg.findme.findmebackend.repository.projection.LinkClicks;
import mg.findme.findmebackend.repository.projection.TimePoint;
import mg.findme.findmebackend.repository.projection.VisitorSplit;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class InsightsService {

    private static final int DEFAULT_RANGE_DAYS = 30;
    private static final int TOP_LINKS_LIMIT = 8;

    private final LinkEventRepository events;
    private final LinkRepository links;

    public InsightsService(LinkEventRepository events, LinkRepository links) {
        this.events = events;
        this.links = links;
    }

    @Transactional(readOnly = true)
    public GlobalInsightsDTO global(UUID userId, LocalDate from, LocalDate to, String granularity) {
        Range r = Range.resolve(from, to);
        String gran = normalizeGranularity(granularity);

        long views = events.countByUserIdAndTypeAndOccurredAtBetween(userId, EventType.VIEW, r.start, r.end);
        long clicks = events.countByUserIdAndTypeAndOccurredAtBetween(userId, EventType.CLICK, r.start, r.end);
        long unique = events.countUniqueVisitors(userId, r.start, r.end);
        long returning = events.countReturningVisitors(userId, r.start, r.end);

        List<TrendPoint> trend = rollupTrend(events.dailySeries(userId, r.start, r.end), r, gran);
        List<VisitorTrendPoint> visitorTrend =
                rollupVisitors(events.newVsReturningSeries(userId, r.start, r.end), r, gran);
        List<LinkRankItem> topLinks = rankLinks(userId, events.topLinks(userId, r.start, r.end, TOP_LINKS_LIMIT), views);

        return new GlobalInsightsDTO(
                r.from.toString(), r.to.toString(), gran,
                InsightsSummary.of(views, clicks, unique, returning),
                trend, visitorTrend, topLinks,
                categories(events.countryBreakdown(userId, r.start, r.end)),
                categories(events.deviceBreakdown(userId, r.start, r.end)),
                categories(events.browserBreakdown(userId, r.start, r.end)),
                categories(events.referrerBreakdown(userId, r.start, r.end)),
                heatmap(events.activityHeatmap(userId, r.start, r.end)));
    }

    @Transactional(readOnly = true)
    public LinkInsightsDTO forLink(UUID userId, UUID linkId, LocalDate from, LocalDate to, String granularity) {
        Link link = links.findByIdAndUserId(linkId, userId).orElseThrow(LinkNotFoundException::new);
        Range r = Range.resolve(from, to);
        String gran = normalizeGranularity(granularity);

        long views = events.countByUserIdAndTypeAndOccurredAtBetween(userId, EventType.VIEW, r.start, r.end);
        long clicks = events.countByUserIdAndLinkIdAndTypeAndOccurredAtBetween(
                userId, linkId, EventType.CLICK, r.start, r.end);
        long unique = events.countLinkVisitors(userId, linkId, r.start, r.end);
        long returning = events.countLinkReturningVisitors(userId, linkId, r.start, r.end);

        List<TrendPoint> trend = rollupTrend(events.dailyLinkSeries(userId, linkId, r.start, r.end), r, gran);

        return new LinkInsightsDTO(
                link.getId(), link.getTitle(), link.getUrl(),
                r.from.toString(), r.to.toString(), gran,
                InsightsSummary.of(views, clicks, unique, returning),
                trend,
                categories(events.linkCountryBreakdown(userId, linkId, r.start, r.end)),
                categories(events.linkDeviceBreakdown(userId, linkId, r.start, r.end)),
                categories(events.linkBrowserBreakdown(userId, linkId, r.start, r.end)),
                categories(events.linkReferrerBreakdown(userId, linkId, r.start, r.end)),
                heatmap(events.linkActivityHeatmap(userId, linkId, r.start, r.end)));
    }

    // ---- shaping helpers -------------------------------------------------

    private List<LinkRankItem> rankLinks(UUID userId, List<LinkClicks> rows, long totalViews) {
        if (rows.isEmpty()) {
            return List.of();
        }
        List<UUID> ids = rows.stream().map(LinkClicks::getLinkId).toList();
        Map<UUID, Link> byId = links.findAllById(ids).stream()
                .filter(l -> l.getUserId().equals(userId))
                .collect(Collectors.toMap(Link::getId, l -> l));
        List<LinkRankItem> out = new ArrayList<>(rows.size());
        for (LinkClicks row : rows) {
            Link l = byId.get(row.getLinkId());
            if (l == null) {
                continue;
            }
            double ctr = totalViews == 0 ? 0.0 : Math.round((row.getClicks() * 10000.0) / totalViews) / 100.0;
            out.add(new LinkRankItem(l.getId(), l.getTitle(), l.getUrl(), row.getClicks(), row.getVisitors(), ctr));
        }
        return out;
    }

    private List<CategoryCount> categories(List<LabelCount> rows) {
        return rows.stream().map(r -> new CategoryCount(r.getLabel(), r.getCount())).toList();
    }

    private List<HeatPoint> heatmap(List<HeatCell> cells) {
        return cells.stream().map(c -> new HeatPoint(c.getDow(), c.getHour(), c.getCount())).toList();
    }

    /** Fill missing days with zeros, then collapse into daily/weekly/monthly buckets. */
    private List<TrendPoint> rollupTrend(List<TimePoint> daily, Range r, String gran) {
        Map<LocalDate, long[]> byDay = new LinkedHashMap<>();
        for (LocalDate d = r.from; !d.isAfter(r.to); d = d.plusDays(1)) {
            byDay.put(d, new long[2]);
        }
        for (TimePoint p : daily) {
            LocalDate d = p.getBucket().atZone(ZoneOffset.UTC).toLocalDate();
            long[] slot = byDay.get(d);
            if (slot != null) {
                slot[0] += p.getViews();
                slot[1] += p.getClicks();
            }
        }
        Map<LocalDate, long[]> buckets = new LinkedHashMap<>();
        byDay.forEach((day, vc) -> {
            LocalDate key = bucketKey(day, gran);
            long[] slot = buckets.computeIfAbsent(key, k -> new long[2]);
            slot[0] += vc[0];
            slot[1] += vc[1];
        });
        return buckets.entrySet().stream()
                .map(e -> new TrendPoint(e.getKey().toString(), e.getValue()[0], e.getValue()[1]))
                .toList();
    }

    private List<VisitorTrendPoint> rollupVisitors(List<VisitorSplit> daily, Range r, String gran) {
        Map<LocalDate, long[]> buckets = new LinkedHashMap<>();
        for (VisitorSplit p : daily) {
            LocalDate day = p.getBucket().atZone(ZoneOffset.UTC).toLocalDate();
            LocalDate key = bucketKey(day, gran);
            long[] slot = buckets.computeIfAbsent(key, k -> new long[2]);
            slot[0] += p.getNewVisitors();
            slot[1] += p.getReturningVisitors();
        }
        return buckets.entrySet().stream()
                .map(e -> new VisitorTrendPoint(e.getKey().toString(), e.getValue()[0], e.getValue()[1]))
                .toList();
    }

    private static LocalDate bucketKey(LocalDate day, String gran) {
        return switch (gran) {
            case "weekly" -> day.minusDays(day.getDayOfWeek().getValue() - 1L);
            case "monthly" -> day.withDayOfMonth(1);
            default -> day;
        };
    }

    private static String normalizeGranularity(String g) {
        if (g == null) {
            return "daily";
        }
        String s = g.trim().toLowerCase();
        return switch (s) {
            case "weekly", "monthly", "daily" -> s;
            default -> "daily";
        };
    }

    /** Resolved, clamped date range plus the instant bounds for querying. */
    private record Range(LocalDate from, LocalDate to, Instant start, Instant end) {
        static Range resolve(LocalDate from, LocalDate to) {
            LocalDate resolvedTo = to != null ? to : LocalDate.now(ZoneOffset.UTC);
            LocalDate resolvedFrom = from != null ? from : resolvedTo.minusDays(DEFAULT_RANGE_DAYS - 1L);
            if (resolvedFrom.isAfter(resolvedTo)) {
                LocalDate tmp = resolvedFrom;
                resolvedFrom = resolvedTo;
                resolvedTo = tmp;
            }
            Instant start = resolvedFrom.atStartOfDay(ZoneOffset.UTC).toInstant();
            Instant end = resolvedTo.plusDays(1).atStartOfDay(ZoneOffset.UTC).toInstant().minusMillis(1);
            return new Range(resolvedFrom, resolvedTo, start, end);
        }
    }
}
