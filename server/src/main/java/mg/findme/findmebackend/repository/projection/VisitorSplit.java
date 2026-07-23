package mg.findme.findmebackend.repository.projection;

import java.time.Instant;

/** New vs returning visitor counts for one day bucket. */
public interface VisitorSplit {
    Instant getBucket();

    long getNewVisitors();

    long getReturningVisitors();
}
