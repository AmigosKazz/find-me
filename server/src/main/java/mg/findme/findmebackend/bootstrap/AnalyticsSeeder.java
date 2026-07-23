package mg.findme.findmebackend.bootstrap;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;
import java.util.concurrent.ThreadLocalRandom;
import mg.findme.findmebackend.model.entity.Link;
import mg.findme.findmebackend.model.entity.LinkEvent;
import mg.findme.findmebackend.model.enums.EventType;
import mg.findme.findmebackend.repository.LinkEventRepository;
import mg.findme.findmebackend.repository.LinkRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.boot.autoconfigure.condition.ConditionalOnProperty;
import org.springframework.stereotype.Component;

/**
 * Dev-only synthetic analytics. Disabled unless `findme.analytics.seed=true`.
 * Populates ~60 days of events so the Insights page renders with real-looking data.
 */
@Component
@ConditionalOnProperty(name = "findme.analytics.seed", havingValue = "true")
public class AnalyticsSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AnalyticsSeeder.class);

    private static final String[] COUNTRIES = {"US", "GB", "FR", "MG", "DE", "CA", "IN", "BR", null};
    private static final String[] DEVICES = {"Mobile", "Desktop", "Tablet"};
    private static final String[] BROWSERS = {"Chrome", "Safari", "Firefox", "Edge", "Opera"};
    private static final String[] REFERRERS = {
            "instagram.com", "t.co", "linkedin.com", "youtube.com", "google.com", null, null};

    private final LinkRepository links;
    private final LinkEventRepository events;

    public AnalyticsSeeder(LinkRepository links, LinkEventRepository events) {
        this.links = links;
        this.events = events;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (events.count() > 0) {
            log.info("Analytics seeder skipped — link_events already populated.");
            return;
        }
        List<Link> allLinks = links.findAll();
        if (allLinks.isEmpty()) {
            log.info("Analytics seeder skipped — no links to attribute events to.");
            return;
        }

        ThreadLocalRandom rnd = ThreadLocalRandom.current();
        List<LinkEvent> batch = new ArrayList<>();
        Instant now = Instant.now();

        for (Link link : allLinks) {
            int visitorPool = rnd.nextInt(20, 80);
            List<String> visitors = new ArrayList<>(visitorPool);
            for (int i = 0; i < visitorPool; i++) {
                visitors.add(UUID.randomUUID().toString().replace("-", ""));
            }
            for (int day = 0; day < 60; day++) {
                int dayViews = rnd.nextInt(0, 25);
                for (int v = 0; v < dayViews; v++) {
                    Instant when = now.minus(day, ChronoUnit.DAYS)
                            .minus(rnd.nextInt(0, 24 * 60), ChronoUnit.MINUTES);
                    String visitor = visitors.get(rnd.nextInt(visitors.size()));
                    batch.add(build(link, EventType.VIEW, visitor, when, rnd));
                    if (rnd.nextDouble() < 0.35) {
                        batch.add(build(link, EventType.CLICK, visitor, when.plusSeconds(20), rnd));
                    }
                }
            }
        }
        events.saveAll(batch);
        log.info("Analytics seeder inserted {} synthetic events across {} links.", batch.size(), allLinks.size());
    }

    private LinkEvent build(Link link, EventType type, String visitor, Instant when, ThreadLocalRandom rnd) {
        return LinkEvent.builder()
                .userId(link.getUserId())
                .linkId(type == EventType.CLICK ? link.getId() : null)
                .type(type)
                .visitorHash(visitor)
                .country(COUNTRIES[rnd.nextInt(COUNTRIES.length)])
                .device(DEVICES[rnd.nextInt(DEVICES.length)])
                .browser(BROWSERS[rnd.nextInt(BROWSERS.length)])
                .referrer(REFERRERS[rnd.nextInt(REFERRERS.length)])
                .occurredAt(when)
                .build();
    }
}
