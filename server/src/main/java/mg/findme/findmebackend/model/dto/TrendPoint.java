package mg.findme.findmebackend.model.dto;

/** One point on a views/clicks trend curve. `date` is the ISO bucket start (yyyy-MM-dd). */
public record TrendPoint(String date, long views, long clicks) { }
