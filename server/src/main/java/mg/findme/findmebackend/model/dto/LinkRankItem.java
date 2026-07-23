package mg.findme.findmebackend.model.dto;

import java.util.UUID;

/** One row in the most-performing links ranking. */
public record LinkRankItem(UUID id, String title, String url, long clicks, long visitors, double ctr) { }
