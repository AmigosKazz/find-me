package mg.findme.findmebackend.model.dto;

/** Activity count for a (day-of-week 0=Sun .. 6=Sat, hour 0..23) cell. */
public record HeatPoint(int day, int hour, long count) { }
