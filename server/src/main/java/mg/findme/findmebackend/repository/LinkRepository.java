package mg.findme.findmebackend.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;
import mg.findme.findmebackend.model.entity.Link;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface LinkRepository extends JpaRepository<Link, UUID> {

    List<Link> findByUserIdOrderByPositionAsc(UUID userId);

    List<Link> findByUserIdAndActiveTrueOrderByPositionAsc(UUID userId);

    Optional<Link> findByIdAndUserId(UUID id, UUID userId);

    @Query("SELECT COALESCE(MAX(l.position), -1) FROM Link l WHERE l.userId = :userId")
    int maxPosition(@Param("userId") UUID userId);
}
