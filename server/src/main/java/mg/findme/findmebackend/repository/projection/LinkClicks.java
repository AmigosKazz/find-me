package mg.findme.findmebackend.repository.projection;

import java.util.UUID;

/** Click count for a single link, for the top-links ranking. */
public interface LinkClicks {
    UUID getLinkId();

    long getClicks();

    long getVisitors();
}
