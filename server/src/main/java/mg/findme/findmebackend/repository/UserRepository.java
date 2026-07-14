package mg.findme.findmebackend.repository;

import java.util.Optional;
import java.util.UUID;
import mg.findme.findmebackend.model.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface UserRepository extends JpaRepository<User, UUID> {

    Optional<User> findByEmail(String email);

    Optional<User> findByUsername(String username);

    Optional<User> findByGoogleSub(String googleSub);

    @Query("SELECT u FROM User u WHERE lower(u.email) = lower(:value) OR lower(u.username) = lower(:value)")
    Optional<User> findByEmailOrUsername(@Param("value") String value);

    boolean existsByEmail(String email);

    boolean existsByUsername(String username);
}
