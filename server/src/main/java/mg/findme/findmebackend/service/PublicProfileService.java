package mg.findme.findmebackend.service;

import mg.findme.findmebackend.exception.UserNotFoundException;
import mg.findme.findmebackend.model.dto.PublicProfileResponse;
import mg.findme.findmebackend.model.entity.User;
import mg.findme.findmebackend.repository.LinkRepository;
import mg.findme.findmebackend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class PublicProfileService {

    private final UserRepository userRepository;
    private final LinkRepository linkRepository;

    public PublicProfileService(UserRepository userRepository, LinkRepository linkRepository) {
        this.userRepository = userRepository;
        this.linkRepository = linkRepository;
    }

    @Transactional(readOnly = true)
    public PublicProfileResponse getByUsername(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(UserNotFoundException::new);
        if (user.isBanned()) {
            throw new UserNotFoundException();
        }
        return PublicProfileResponse.from(
                user,
                linkRepository.findByUserIdAndActiveTrueOrderByPositionAsc(user.getId())
        );
    }
}
