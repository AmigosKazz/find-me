package mg.findme.findmebackend.model.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import java.time.Instant;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import mg.findme.findmebackend.model.enums.EventType;

/** Append-only analytics event: a profile view or a link click. */
@Entity
@Table(name = "link_events")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class LinkEvent {

    @Id
    @GeneratedValue
    private UUID id;

    @Column(name = "user_id", nullable = false)
    private UUID userId;

    /** Null for bare profile views; set for link clicks. */
    @Column(name = "link_id")
    private UUID linkId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 10)
    private EventType type;

    /** SHA-256 of ip + user-agent + owner id — anonymous, stable per visitor. */
    @Column(name = "visitor_hash", nullable = false, length = 64)
    private String visitorHash;

    @Column(length = 2)
    private String country;

    @Column(length = 20)
    private String device;

    @Column(length = 40)
    private String browser;

    @Column(length = 255)
    private String referrer;

    @Column(name = "occurred_at", nullable = false)
    private Instant occurredAt;
}
