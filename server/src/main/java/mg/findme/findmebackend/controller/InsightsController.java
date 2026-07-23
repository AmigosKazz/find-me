package mg.findme.findmebackend.controller;

import java.time.LocalDate;
import java.util.UUID;
import mg.findme.findmebackend.model.dto.GlobalInsightsDTO;
import mg.findme.findmebackend.model.dto.LinkInsightsDTO;
import mg.findme.findmebackend.security.CustomUserDetails;
import mg.findme.findmebackend.service.InsightsService;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/insights")
public class InsightsController {

    private final InsightsService insightsService;

    public InsightsController(InsightsService insightsService) {
        this.insightsService = insightsService;
    }

    /** Aggregated activity across every link. e.g. /insights/global?from=2026-01-01&to=2026-07-23 */
    @GetMapping("/global")
    public GlobalInsightsDTO global(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(required = false) String granularity
    ) {
        return insightsService.global(userDetails.getId(), from, to, granularity);
    }

    /** Analytics for one link. e.g. /insights/links/{id}?from=2026-01-01&to=2026-07-23&granularity=weekly */
    @GetMapping("/links/{linkId}")
    public LinkInsightsDTO forLink(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID linkId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(required = false) String granularity
    ) {
        return insightsService.forLink(userDetails.getId(), linkId, from, to, granularity);
    }
}
