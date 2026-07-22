package mg.findme.findmebackend.service;

import java.io.IOException;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import mg.findme.findmebackend.config.R2Properties;
import mg.findme.findmebackend.exception.InvalidUploadException;
import mg.findme.findmebackend.model.dto.AuthResponse;
import mg.findme.findmebackend.model.dto.UpdateProfileRequest;
import mg.findme.findmebackend.model.entity.User;
import mg.findme.findmebackend.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

@Service
public class UserService {

    private static final Set<String> ALLOWED_TYPES = Set.of("image/jpeg", "image/png", "image/webp");
    private static final Map<String, String> MIME_TO_EXT = Map.of(
            "image/jpeg", ".jpg",
            "image/png", ".png",
            "image/webp", ".webp"
    );
    private static final long MAX_AVATAR_BYTES = 5 * 1024 * 1024;

    private final UserRepository userRepository;
    private final S3Client r2Client;
    private final R2Properties r2Properties;

    public UserService(UserRepository userRepository, S3Client r2Client, R2Properties r2Properties) {
        this.userRepository = userRepository;
        this.r2Client = r2Client;
        this.r2Properties = r2Properties;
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
        if (r2Properties.publicAvatarsBaseUrl() == null || r2Properties.publicAvatarsBaseUrl().isBlank()) {
            throw new InvalidUploadException("Photo storage is not configured yet.");
        }
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_TYPES.contains(contentType)) {
            throw new InvalidUploadException("Unsupported image type. Use JPEG, PNG or WebP.");
        }
        if (file.getSize() > MAX_AVATAR_BYTES) {
            throw new InvalidUploadException("Image must be 5 MB or smaller.");
        }

        String ext = MIME_TO_EXT.getOrDefault(contentType, ".jpg");
        String key = user.getId() + "/" + UUID.randomUUID() + ext;

        try {
            r2Client.putObject(
                    PutObjectRequest.builder()
                            .bucket(r2Properties.bucketAvatars())
                            .key(key)
                            .contentType(contentType)
                            .contentLength(file.getSize())
                            .build(),
                    RequestBody.fromBytes(file.getBytes()));
        } catch (IOException e) {
            throw new InvalidUploadException("Could not read the uploaded file.");
        }

        User managed = userRepository.findById(user.getId()).orElseThrow();
        managed.setAvatarUrl(r2Properties.publicAvatarsBaseUrl() + "/" + key);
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
