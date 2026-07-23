package mg.findme.findmebackend.repository.projection;

import java.time.Instant;

/** One time bucket with view/click counts, for trend series. */
public interface TimePoint {
    Instant getBucket();

    long getViews();

    long getClicks();
}
