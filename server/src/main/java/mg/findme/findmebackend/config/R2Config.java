package mg.findme.findmebackend.config;

import java.net.URI;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import software.amazon.awssdk.auth.credentials.AwsBasicCredentials;
import software.amazon.awssdk.auth.credentials.StaticCredentialsProvider;
import software.amazon.awssdk.core.checksums.RequestChecksumCalculation;
import software.amazon.awssdk.core.checksums.ResponseChecksumValidation;
import software.amazon.awssdk.http.urlconnection.UrlConnectionHttpClient;
import software.amazon.awssdk.regions.Region;
import software.amazon.awssdk.services.s3.S3Client;
import software.amazon.awssdk.services.s3.S3Configuration;

@Configuration
@EnableConfigurationProperties(R2Properties.class)
public class R2Config {

    private static final Region R2_REGION = Region.of("auto");

    private final R2Properties properties;

    public R2Config(R2Properties properties) {
        this.properties = properties;
    }

    @Bean
    public S3Client r2Client() {
        // Fall back to non-blank placeholders so the context still boots when R2
        // isn't configured yet. Avatar uploads guard on publicAvatarsBaseUrl and
        // return a friendly error until real credentials are supplied.
        String accountId = orDefault(properties.accountId(), "unconfigured");
        String accessKey = orDefault(properties.accessKey(), "unconfigured");
        String secretKey = orDefault(properties.secretKey(), "unconfigured");

        return S3Client.builder()
                .region(R2_REGION)
                .endpointOverride(URI.create("https://" + accountId + ".r2.cloudflarestorage.com"))
                .credentialsProvider(StaticCredentialsProvider.create(
                        AwsBasicCredentials.create(accessKey, secretKey)))
                .serviceConfiguration(S3Configuration.builder().pathStyleAccessEnabled(true).build())
                .requestChecksumCalculation(RequestChecksumCalculation.WHEN_REQUIRED)
                .responseChecksumValidation(ResponseChecksumValidation.WHEN_REQUIRED)
                .httpClient(UrlConnectionHttpClient.create())
                .build();
    }

    private static String orDefault(String value, String fallback) {
        return value == null || value.isBlank() ? fallback : value;
    }
}
