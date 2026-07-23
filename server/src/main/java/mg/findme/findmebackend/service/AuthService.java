package mg.findme.findmebackend.service;

import com.google.api.client.googleapis.auth.oauth2.GoogleIdToken;
import com.google.api.client.googleapis.auth.oauth2.GoogleIdTokenVerifier;
import java.io.IOException;
import java.security.GeneralSecurityException;
import java.time.Duration;
import java.time.Instant;
import java.util.Optional;
import mg.findme.findmebackend.exception.EmailAlreadyExistsException;
import mg.findme.findmebackend.exception.EmailNotVerifiedException;
import mg.findme.findmebackend.exception.InvalidGoogleTokenException;
import mg.findme.findmebackend.exception.InvalidResetCodeException;
import mg.findme.findmebackend.exception.InvalidVerificationCodeException;
import mg.findme.findmebackend.exception.UsernameAlreadyExistsException;
import mg.findme.findmebackend.model.dto.AuthResponse;
import mg.findme.findmebackend.model.dto.ForgotPasswordRequest;
import mg.findme.findmebackend.model.dto.GoogleLoginRequest;
import mg.findme.findmebackend.model.dto.LoginRequest;
import mg.findme.findmebackend.model.dto.RegisterRequest;
import mg.findme.findmebackend.model.dto.ResendVerificationRequest;
import mg.findme.findmebackend.model.dto.ResetPasswordRequest;
import mg.findme.findmebackend.model.dto.VerifyEmailRequest;
import mg.findme.findmebackend.model.entity.User;
import mg.findme.findmebackend.model.enums.ProfileType;
import mg.findme.findmebackend.model.enums.Role;
import mg.findme.findmebackend.repository.UserRepository;
import mg.findme.findmebackend.security.CustomUserDetails;
import mg.findme.findmebackend.security.JwtService;
import mg.findme.findmebackend.utils.VerificationCodeGenerator;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.LockedException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private static final Duration CODE_TTL = Duration.ofMinutes(15);

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final EmailService emailService;
    private final GoogleIdTokenVerifier googleIdTokenVerifier;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            AuthenticationManager authenticationManager,
            EmailService emailService,
            GoogleIdTokenVerifier googleIdTokenVerifier
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
        this.emailService = emailService;
        this.googleIdTokenVerifier = googleIdTokenVerifier;
    }

    @Transactional
    public AuthResponse register(RegisterRequest request) {
        String email = request.email().toLowerCase();
        String username = request.username().toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new EmailAlreadyExistsException();
        }
        if (userRepository.existsByUsername(username)) {
            throw new UsernameAlreadyExistsException();
        }

        String code = VerificationCodeGenerator.sixDigitCode();

        User user = User.builder()
                .email(email)
                .username(username)
                .password(passwordEncoder.encode(request.password()))
                .role(Role.USER)
                .emailVerified(false)
                .verificationCode(code)
                .verificationCodeExpiresAt(Instant.now().plus(CODE_TTL))
                .profileType(request.profileType() == null ? ProfileType.CLASSIC : request.profileType())
                .build();

        userRepository.save(user);
        emailService.sendVerificationCode(user, code);

        return toAuthResponse(null, user);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmailOrUsername(request.emailOrUsername())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getEmail(), request.password())
        );

        if (!user.isEmailVerified()) {
            throw new EmailNotVerifiedException();
        }

        return toAuthResponse(jwtService.generateToken(new CustomUserDetails(user)), user);
    }

    @Transactional
    public AuthResponse verifyEmail(VerifyEmailRequest request) {
        User user = userRepository.findByEmail(request.email().toLowerCase())
                .orElseThrow(InvalidVerificationCodeException::new);

        Instant expiresAt = user.getVerificationCodeExpiresAt();
        String storedCode = user.getVerificationCode();
        if (storedCode == null || expiresAt == null
                || expiresAt.isBefore(Instant.now())
                || !storedCode.equals(request.code())) {
            throw new InvalidVerificationCodeException();
        }

        user.setEmailVerified(true);
        user.setVerificationCode(null);
        user.setVerificationCodeExpiresAt(null);

        return toAuthResponse(jwtService.generateToken(new CustomUserDetails(user)), user);
    }

    @Transactional
    public void resendVerification(ResendVerificationRequest request) {
        Optional<User> maybeUser = userRepository.findByEmail(request.email().toLowerCase());
        if (maybeUser.isEmpty()) return;
        User user = maybeUser.get();
        if (user.isEmailVerified()) return;

        String code = VerificationCodeGenerator.sixDigitCode();
        user.setVerificationCode(code);
        user.setVerificationCodeExpiresAt(Instant.now().plus(CODE_TTL));

        emailService.sendVerificationCode(user, code);
    }

    @Transactional
    public void forgotPassword(ForgotPasswordRequest request) {
        Optional<User> maybeUser = userRepository.findByEmail(request.email().toLowerCase());
        if (maybeUser.isEmpty()) return;
        User user = maybeUser.get();

        String code = VerificationCodeGenerator.sixDigitCode();
        user.setResetCode(code);
        user.setResetCodeExpiresAt(Instant.now().plus(CODE_TTL));

        emailService.sendPasswordResetCode(user, code);
    }

    @Transactional
    public AuthResponse resetPassword(ResetPasswordRequest request) {
        User user = userRepository.findByEmail(request.email().toLowerCase())
                .orElseThrow(InvalidResetCodeException::new);

        Instant expiresAt = user.getResetCodeExpiresAt();
        String storedCode = user.getResetCode();
        if (storedCode == null || expiresAt == null
                || expiresAt.isBefore(Instant.now())
                || !storedCode.equals(request.code())) {
            throw new InvalidResetCodeException();
        }

        user.setPassword(passwordEncoder.encode(request.newPassword()));
        user.setResetCode(null);
        user.setResetCodeExpiresAt(null);
        // Setting a password implicitly verifies ownership of the email.
        if (!user.isEmailVerified()) {
            user.setEmailVerified(true);
            user.setVerificationCode(null);
            user.setVerificationCodeExpiresAt(null);
        }

        return toAuthResponse(jwtService.generateToken(new CustomUserDetails(user)), user);
    }

    @Transactional
    public AuthResponse loginWithGoogle(GoogleLoginRequest request) {
        GoogleIdToken.Payload payload = verifyGoogleIdToken(request.idToken());

        String googleSub = payload.getSubject();
        String email = payload.getEmail();
        Boolean emailVerifiedByGoogle = payload.getEmailVerified();

        if (!Boolean.TRUE.equals(emailVerifiedByGoogle)) {
            throw new InvalidGoogleTokenException();
        }

        User user = userRepository.findByGoogleSub(googleSub)
                .or(() -> userRepository.findByEmail(email.toLowerCase()))
                .map(existing -> linkGoogle(existing, googleSub))
                .orElseGet(() -> createGoogleUser(googleSub, email));

        if (user.isBanned()) {
            throw new LockedException("Account is banned");
        }

        return toAuthResponse(jwtService.generateToken(new CustomUserDetails(user)), user);
    }

    public AuthResponse me(CustomUserDetails userDetails) {
        return toAuthResponse(null, userDetails.user());
    }

    private User linkGoogle(User user, String googleSub) {
        if (user.getGoogleSub() == null) {
            user.setGoogleSub(googleSub);
        }
        if (!user.isEmailVerified()) {
            user.setEmailVerified(true);
            user.setVerificationCode(null);
            user.setVerificationCodeExpiresAt(null);
        }
        return user;
    }

    private User createGoogleUser(String googleSub, String email) {
        String normalizedEmail = email.toLowerCase();
        String username = generateUniqueUsername(normalizedEmail);
        User user = User.builder()
                .email(normalizedEmail)
                .username(username)
                .password(null)
                .role(Role.USER)
                .emailVerified(true)
                .googleSub(googleSub)
                .build();
        return userRepository.save(user);
    }

    private String generateUniqueUsername(String email) {
        String base = email.split("@")[0].toLowerCase().replaceAll("[^a-z0-9._-]", "");
        if (base.length() < 3) base = "user" + base;
        if (base.length() > 27) base = base.substring(0, 27);
        String candidate = base;
        int suffix = 1;
        while (userRepository.existsByUsername(candidate)) {
            candidate = base + suffix++;
        }
        return candidate;
    }

    private GoogleIdToken.Payload verifyGoogleIdToken(String idTokenString) {
        try {
            GoogleIdToken idToken = googleIdTokenVerifier.verify(idTokenString);
            if (idToken == null) throw new InvalidGoogleTokenException();
            return idToken.getPayload();
        } catch (GeneralSecurityException | IOException | IllegalArgumentException ex) {
            throw new InvalidGoogleTokenException();
        }
    }

    private AuthResponse toAuthResponse(String token, User user) {
        return new AuthResponse(
                token,
                new AuthResponse.UserInfo(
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
                )
        );
    }
}
