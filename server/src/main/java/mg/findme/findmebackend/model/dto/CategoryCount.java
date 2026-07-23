package mg.findme.findmebackend.model.dto;

/** A labelled slice of a distribution (country, device, browser, referrer). */
public record CategoryCount(String label, long count) { }
