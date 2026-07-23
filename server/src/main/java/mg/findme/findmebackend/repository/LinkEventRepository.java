package mg.findme.findmebackend.repository;

import java.time.Instant;
import java.util.List;
import java.util.UUID;
import mg.findme.findmebackend.model.entity.LinkEvent;
import mg.findme.findmebackend.model.enums.EventType;
import mg.findme.findmebackend.repository.projection.HeatCell;
import mg.findme.findmebackend.repository.projection.LabelCount;
import mg.findme.findmebackend.repository.projection.LinkClicks;
import mg.findme.findmebackend.repository.projection.TimePoint;
import mg.findme.findmebackend.repository.projection.VisitorSplit;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface LinkEventRepository extends JpaRepository<LinkEvent, UUID> {

    long countByUserIdAndTypeAndOccurredAtBetween(UUID userId, EventType type, Instant from, Instant to);

    long countByUserIdAndLinkIdAndTypeAndOccurredAtBetween(
            UUID userId, UUID linkId, EventType type, Instant from, Instant to);

    @Query("SELECT COUNT(DISTINCT e.visitorHash) FROM LinkEvent e "
            + "WHERE e.userId = :uid AND e.occurredAt BETWEEN :from AND :to")
    long countUniqueVisitors(@Param("uid") UUID uid,
                             @Param("from") Instant from, @Param("to") Instant to);

    @Query("SELECT COUNT(DISTINCT e.visitorHash) FROM LinkEvent e "
            + "WHERE e.userId = :uid AND e.linkId = :lid AND e.occurredAt BETWEEN :from AND :to")
    long countLinkVisitors(@Param("uid") UUID uid, @Param("lid") UUID lid,
                           @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT COUNT(*) FROM ("
            + "  SELECT visitor_hash FROM link_events"
            + "  WHERE user_id = :uid AND occurred_at BETWEEN :from AND :to"
            + "  GROUP BY visitor_hash"
            + "  HAVING COUNT(DISTINCT date_trunc('day', occurred_at)) > 1"
            + ") t", nativeQuery = true)
    long countReturningVisitors(@Param("uid") UUID uid,
                                @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT COUNT(*) FROM ("
            + "  SELECT visitor_hash FROM link_events"
            + "  WHERE user_id = :uid AND link_id = :lid AND occurred_at BETWEEN :from AND :to"
            + "  GROUP BY visitor_hash"
            + "  HAVING COUNT(DISTINCT date_trunc('day', occurred_at)) > 1"
            + ") t", nativeQuery = true)
    long countLinkReturningVisitors(@Param("uid") UUID uid, @Param("lid") UUID lid,
                                    @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT date_trunc('day', occurred_at) AS bucket,"
            + " COUNT(*) FILTER (WHERE type = 'VIEW')  AS views,"
            + " COUNT(*) FILTER (WHERE type = 'CLICK') AS clicks"
            + " FROM link_events"
            + " WHERE user_id = :uid AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY bucket ORDER BY bucket", nativeQuery = true)
    List<TimePoint> dailySeries(@Param("uid") UUID uid,
                                @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT date_trunc('day', occurred_at) AS bucket,"
            + " 0 AS views,"
            + " COUNT(*) FILTER (WHERE type = 'CLICK') AS clicks"
            + " FROM link_events"
            + " WHERE user_id = :uid AND link_id = :lid AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY bucket ORDER BY bucket", nativeQuery = true)
    List<TimePoint> dailyLinkSeries(@Param("uid") UUID uid, @Param("lid") UUID lid,
                                    @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT bucket, "
            + " COUNT(*) FILTER (WHERE first_day = bucket)  AS new_visitors,"
            + " COUNT(*) FILTER (WHERE first_day <> bucket) AS returning_visitors"
            + " FROM ("
            + "   SELECT visitor_hash,"
            + "     date_trunc('day', occurred_at) AS bucket,"
            + "     MIN(date_trunc('day', occurred_at)) OVER (PARTITION BY visitor_hash) AS first_day"
            + "   FROM link_events"
            + "   WHERE user_id = :uid AND occurred_at BETWEEN :from AND :to"
            + "   GROUP BY visitor_hash, date_trunc('day', occurred_at)"
            + " ) t GROUP BY bucket ORDER BY bucket", nativeQuery = true)
    List<VisitorSplit> newVsReturningSeries(@Param("uid") UUID uid,
                                            @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT COALESCE(country, 'Unknown') AS label,"
            + " COUNT(DISTINCT visitor_hash) AS count"
            + " FROM link_events"
            + " WHERE user_id = :uid AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY label ORDER BY count DESC LIMIT 12", nativeQuery = true)
    List<LabelCount> countryBreakdown(@Param("uid") UUID uid,
                                      @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT COALESCE(device, 'Unknown') AS label,"
            + " COUNT(DISTINCT visitor_hash) AS count"
            + " FROM link_events"
            + " WHERE user_id = :uid AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY label ORDER BY count DESC", nativeQuery = true)
    List<LabelCount> deviceBreakdown(@Param("uid") UUID uid,
                                     @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT COALESCE(browser, 'Unknown') AS label,"
            + " COUNT(DISTINCT visitor_hash) AS count"
            + " FROM link_events"
            + " WHERE user_id = :uid AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY label ORDER BY count DESC LIMIT 8", nativeQuery = true)
    List<LabelCount> browserBreakdown(@Param("uid") UUID uid,
                                      @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT COALESCE(referrer, 'Direct') AS label, COUNT(*) AS count"
            + " FROM link_events"
            + " WHERE user_id = :uid AND type = 'CLICK' AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY label ORDER BY count DESC LIMIT 12", nativeQuery = true)
    List<LabelCount> referrerBreakdown(@Param("uid") UUID uid,
                                       @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT CAST(EXTRACT(DOW FROM occurred_at) AS INT) AS dow,"
            + " CAST(EXTRACT(HOUR FROM occurred_at) AS INT) AS hour,"
            + " COUNT(*) AS count"
            + " FROM link_events"
            + " WHERE user_id = :uid AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY dow, hour", nativeQuery = true)
    List<HeatCell> activityHeatmap(@Param("uid") UUID uid,
                                   @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT CAST(EXTRACT(DOW FROM occurred_at) AS INT) AS dow,"
            + " CAST(EXTRACT(HOUR FROM occurred_at) AS INT) AS hour,"
            + " COUNT(*) AS count"
            + " FROM link_events"
            + " WHERE user_id = :uid AND link_id = :lid AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY dow, hour", nativeQuery = true)
    List<HeatCell> linkActivityHeatmap(@Param("uid") UUID uid, @Param("lid") UUID lid,
                                       @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT link_id AS linkId, COUNT(*) AS clicks,"
            + " COUNT(DISTINCT visitor_hash) AS visitors"
            + " FROM link_events"
            + " WHERE user_id = :uid AND type = 'CLICK' AND link_id IS NOT NULL"
            + " AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY link_id ORDER BY clicks DESC LIMIT :limit", nativeQuery = true)
    List<LinkClicks> topLinks(@Param("uid") UUID uid,
                              @Param("from") Instant from, @Param("to") Instant to,
                              @Param("limit") int limit);

    // Per-link distributions reuse the same shape, scoped to one link.
    @Query(value = "SELECT COALESCE(country, 'Unknown') AS label,"
            + " COUNT(DISTINCT visitor_hash) AS count"
            + " FROM link_events"
            + " WHERE user_id = :uid AND link_id = :lid AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY label ORDER BY count DESC LIMIT 12", nativeQuery = true)
    List<LabelCount> linkCountryBreakdown(@Param("uid") UUID uid, @Param("lid") UUID lid,
                                          @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT COALESCE(device, 'Unknown') AS label,"
            + " COUNT(DISTINCT visitor_hash) AS count"
            + " FROM link_events"
            + " WHERE user_id = :uid AND link_id = :lid AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY label ORDER BY count DESC", nativeQuery = true)
    List<LabelCount> linkDeviceBreakdown(@Param("uid") UUID uid, @Param("lid") UUID lid,
                                         @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT COALESCE(browser, 'Unknown') AS label,"
            + " COUNT(DISTINCT visitor_hash) AS count"
            + " FROM link_events"
            + " WHERE user_id = :uid AND link_id = :lid AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY label ORDER BY count DESC LIMIT 8", nativeQuery = true)
    List<LabelCount> linkBrowserBreakdown(@Param("uid") UUID uid, @Param("lid") UUID lid,
                                          @Param("from") Instant from, @Param("to") Instant to);

    @Query(value = "SELECT COALESCE(referrer, 'Direct') AS label, COUNT(*) AS count"
            + " FROM link_events"
            + " WHERE user_id = :uid AND link_id = :lid AND type = 'CLICK'"
            + " AND occurred_at BETWEEN :from AND :to"
            + " GROUP BY label ORDER BY count DESC LIMIT 12", nativeQuery = true)
    List<LabelCount> linkReferrerBreakdown(@Param("uid") UUID uid, @Param("lid") UUID lid,
                                           @Param("from") Instant from, @Param("to") Instant to);
}
