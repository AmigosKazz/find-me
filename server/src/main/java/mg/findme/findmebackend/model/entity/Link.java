package mg.findme.findmebackend.model.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import java.util.Map;
import java.util.UUID;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

@Entity
@Table(name = "links")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Link extends BaseEntity {

    @Column(name = "user_id", nullable = false)
    private UUID userId;

    @Column(nullable = false, length = 120)
    private String title;

    @Column(length = 2048)
    private String url;

    /** Block type: link | gallery | booking | map. Immutable after creation. */
    @Builder.Default
    @Column(nullable = false, length = 20)
    private String type = "link";

    /** Type-specific payload: thumbnail (link), images (gallery), address (map). */
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(columnDefinition = "jsonb")
    private Map<String, Object> data;

    @Column(nullable = false)
    private int position;

    @Builder.Default
    @Column(nullable = false)
    private boolean active = true;
}
