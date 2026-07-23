package mg.findme.findmebackend.model.dto;

/** New vs returning visitor counts for one bucket. */
public record VisitorTrendPoint(String date, long newVisitors, long returningVisitors) { }
