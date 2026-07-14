package mg.findme.findmebackend.service;

import mg.findme.findmebackend.model.dto.AuthResponse;
import mg.findme.findmebackend.model.dto.UpdateProfileRequest;
import mg.findme.findmebackend.model.entity.User;
import mg.findme.findmebackend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Transactional
    public AuthResponse.UserInfo updateProfile(User user, UpdateProfileRequest request) {
        User managed = userRepository.findById(user.getId()).orElseThrow();
        if (request.displayName() != null) {
            String value = request.displayName().trim();
            managed.setDisplayName(value.isEmpty() ? null : value);
        }
        if (request.bio() != null) {
            String value = request.bio().trim();
            managed.setBio(value.isEmpty() ? null : value);
        }
        return new AuthResponse.UserInfo(
                managed.getId(),
                managed.getEmail(),
                managed.getUsername(),
                managed.getRole(),
                managed.getDisplayName(),
                managed.getBio()
        );
    }
}
