package mg.findme.findmebackend.service;

import jakarta.mail.MessagingException;
import jakarta.mail.internet.MimeMessage;
import java.io.UnsupportedEncodingException;
import java.nio.charset.StandardCharsets;
import java.time.Year;
import java.util.Locale;
import mg.findme.findmebackend.config.MailProperties;
import mg.findme.findmebackend.model.entity.User;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

@Service
@EnableConfigurationProperties(MailProperties.class)
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;
    private final TemplateEngine templateEngine;
    private final MailProperties mailProperties;

    public EmailService(JavaMailSender mailSender,
                        TemplateEngine templateEngine,
                        MailProperties mailProperties) {
        this.mailSender = mailSender;
        this.templateEngine = templateEngine;
        this.mailProperties = mailProperties;
    }

    @Async
    public void sendVerificationCode(User user, String code) {
        try {
            Context context = new Context(Locale.ENGLISH);
            context.setVariable("username", user.getUsername());
            context.setVariable("code", code);
            context.setVariable("year", Year.now().getValue());

            String html = templateEngine.process("email/verify-email", context);
            sendHtml(user.getEmail(), "Your find-me verification code", html);
            log.info("Verification code sent to {}", user.getEmail());
        } catch (MessagingException | MailException | UnsupportedEncodingException ex) {
            log.error("Failed to send verification email to {}: {}", user.getEmail(), ex.getMessage(), ex);
        }
    }

    private void sendHtml(String to, String subject, String html)
            throws MessagingException, UnsupportedEncodingException {
        MimeMessage message = mailSender.createMimeMessage();
        MimeMessageHelper helper = new MimeMessageHelper(
                message, MimeMessageHelper.MULTIPART_MODE_NO, StandardCharsets.UTF_8.name());
        helper.setFrom(mailProperties.from(), mailProperties.fromName());
        helper.setTo(to);
        helper.setSubject(subject);
        helper.setText(html, true);
        mailSender.send(message);
    }
}
