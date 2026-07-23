package mg.findme.findmebackend.service;

import mg.findme.findmebackend.model.dto.AuthResponse;
import mg.findme.findmebackend.model.dto.UpdateProfileRequest;
import mg.findme.findmebackend.model.entity.User;
import mg.findme.findmebackend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final MediaStorageService mediaStorageService;

    public UserService(UserRepository userRepository, MediaStorageService mediaStorageService) {
        this.userRepository = userRepository;
        this.mediaStorageService = mediaStorageService;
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
        if (request.socials() != null) {
            managed.setSocials(request.socials());
        }
        if (request.theme() != null) {
            managed.setTheme(request.theme());
        }
        if (request.profileType() != null) {
            managed.setProfileType(request.profileType());
        }
        if (request.templateData() != null) {
            managed.setTemplateData(request.templateData());
        }
        return toUserInfo(managed);
    }

    @Transactional
    public AuthResponse.UserInfo updateAvatar(User user, MultipartFile file) {
        String url = mediaStorageService.uploadImage(user.getId(), file, null);
        User managed = userRepository.findById(user.getId()).orElseThrow();
        managed.setAvatarUrl(url);
        return toUserInfo(managed);
    }

    @Transactional
    public AuthResponse.UserInfo removeAvatar(User user) {
        User managed = userRepository.findById(user.getId()).orElseThrow();
        managed.setAvatarUrl(null);
        return toUserInfo(managed);
    }

    private AuthResponse.UserInfo toUserInfo(User user) {
        return new AuthResponse.UserInfo(
                user.getId(),
                user.getEmail(),
                user.getUsername(),
                user.getRole(),
                user.getDisplayName(),
                user.getBio(),
                user.getAvatarUrl(),
                user.getSocials(),
                user.getTheme(),
                user.getProfileType(),
                user.getTemplateData()
        );
    }
}
