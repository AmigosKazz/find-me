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
            "image/webp", ".webp"
    );
    private static final long MAX_IMAGE_BYTES = 5 * 1024 * 1024;

    private final S3Client r2Client;
    private final R2Properties r2Properties;

    public MediaStorageService(S3Client r2Client, R2Properties r2Properties) {
        this.r2Client = r2Client;
        this.r2Properties = r2Properties;
    }

    public boolean isSupportedImageType(String contentType) {
        return contentType != null && ALLOWED_TYPES.contains(contentType);
    }

    public long maxImageBytes() {
        return MAX_IMAGE_BYTES;
    }

    /** Validates and uploads an image to R2, returning its public URL. */
    public String uploadImage(UUID userId, MultipartFile file, String folder) {
        String contentType = file.getContentType();
        if (!isSupportedImageType(contentType)) {
            throw new InvalidUploadException("Unsupported image type. Use JPEG, PNG or WebP.");
        }
        if (file.getSize() > MAX_IMAGE_BYTES) {
            throw new InvalidUploadException("Image must be 5 MB or smaller.");
        }
        byte[] bytes;
        try {
            bytes = file.getBytes();
        } catch (IOException e) {
            throw new InvalidUploadException("Could not read the uploaded file.");
        }
        return put(userId, bytes, folder, contentType);
    }

    /** Validates and uploads raw image bytes (e.g. a fetched remote image) to R2. */
    public String uploadImageBytes(UUID userId, byte[] bytes, String contentType, String folder) {
        if (!isSupportedImageType(contentType)) {
            throw new InvalidUploadException("Unsupported image type. Use JPEG, PNG or WebP.");
        }
        if (bytes.length > MAX_IMAGE_BYTES) {
            throw new InvalidUploadException("Image must be 5 MB or smaller.");
        }
        return put(userId, bytes, folder, contentType);
    }

    private String put(UUID userId, byte[] bytes, String folder, String contentType) {
        if (r2Properties.publicAvatarsBaseUrl() == null || r2Properties.publicAvatarsBaseUrl().isBlank()) {
            throw new InvalidUploadException("Media storage is not configured yet.");
        }
        String ext = MIME_TO_EXT.getOrDefault(contentType, ".bin");
        String key = folder == null || folder.isBlank()
                ? userId + "/" + UUID.randomUUID() + ext
                : userId + "/" + folder + "/" + UUID.randomUUID() + ext;

        r2Client.putObject(
                PutObjectRequest.builder()
                        .bucket(r2Properties.bucketAvatars())
                        .key(key)
                        .contentType(contentType)
                        .contentLength((long) bytes.length)
                        .build(),
                RequestBody.fromBytes(bytes));

        return r2Properties.publicAvatarsBaseUrl() + "/" + key;
    }
}
