package mg.findme.findmebackend.service;

import java.io.IOException;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import mg.findme.findmebackend.config.R2Properties;
import mg.findme.findmebackend.exception.InvalidUploadException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import software.amazon.awssdk.core.sync.RequestBody;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.model.PutObjectRequest;

@Service
public class MediaStorageService {

    private static final Set<String> ALLOWED_TYPES = Set.of("image/jpeg", "image/png", "image/webp");
    private static final Map<String, String> MIME_TO_EXT = Map.of(
            "image/jpeg", ".jpg",
            "image/png", ".png",
            "image/webp", ".webp",
            "video/mp4", ".mp4",
            "video/webm", ".webm"
    );
    private static final Set<String> ALLOWED_MEDIA_TYPES =
            Set.of("image/jpeg", "image/png", "image/webp", "video/mp4", "video/webm");
    private static final long MAX_IMAGE_BYTES = 5 * 1024 * 1024;
    private static final long MAX_MEDIA_BYTES = 25L * 1024 * 1024;

    private final S3Client r2Client;
    private final R2Properties r2Properties;

    public MediaStorageService(S3Client r2Client, R2Properties r2Properties) {
        this.r2Client = r2Client;
        this.r2Properties = r2Properties;
    }

    /** Validates and uploads an image to R2, returning its public URL. */
    public String uploadImage(UUID userId, MultipartFile file, String folder) {
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_TYPES.contains(contentType)) {
            throw new InvalidUploadException("Unsupported image type. Use JPEG, PNG or WebP.");
        }
        if (file.getSize() > MAX_IMAGE_BYTES) {
            throw new InvalidUploadException("Image must be 5 MB or smaller.");
        }
        return put(userId, file, folder, contentType);
    }

    /** Validates and uploads a wallpaper image or video to R2, returning its public URL. */
    public String uploadMedia(UUID userId, MultipartFile file, String folder) {
        String contentType = file.getContentType();
        if (contentType == null || !ALLOWED_MEDIA_TYPES.contains(contentType)) {
            throw new InvalidUploadException("Unsupported file. Use an image (JPEG, PNG, WebP) or video (MP4, WebM).");
        }
        if (file.getSize() > MAX_MEDIA_BYTES) {
            throw new InvalidUploadException("File must be 25 MB or smaller.");
        }
        return put(userId, file, folder, contentType);
    }

    private String put(UUID userId, MultipartFile file, String folder, String contentType) {
        if (r2Properties.publicAvatarsBaseUrl() == null || r2Properties.publicAvatarsBaseUrl().isBlank()) {
            throw new InvalidUploadException("Media storage is not configured yet.");
        }
        String ext = MIME_TO_EXT.getOrDefault(contentType, ".bin");
        String key = folder == null || folder.isBlank()
                ? userId + "/" + UUID.randomUUID() + ext
                : userId + "/" + folder + "/" + UUID.randomUUID() + ext;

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

        return r2Properties.publicAvatarsBaseUrl() + "/" + key;
    }
}
