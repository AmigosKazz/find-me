package mg.findme.findmebackend.controller;

import jakarta.validation.Valid;
import mg.findme.findmebackend.model.dto.AuthResponse;
import mg.findme.findmebackend.model.dto.ForgotPasswordRequest;
import mg.findme.findmebackend.model.dto.GoogleLoginRequest;
import mg.findme.findmebackend.model.dto.LoginRequest;
import mg.findme.findmebackend.model.dto.RegisterRequest;
import mg.findme.findmebackend.model.dto.ResendVerificationRequest;
import mg.findme.findmebackend.model.dto.ResetPasswordRequest;
import mg.findme.findmebackend.model.dto.VerifyEmailRequest;
import mg.findme.findmebackend.security.CustomUserDetails;
import mg.findme.findmebackend.service.AuthService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse register(@Valid @RequestBody RegisterRequest request) {
        return authService.register(request);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    @PostMapping("/verify-email")
    public AuthResponse verifyEmail(@Valid @RequestBody VerifyEmailRequest request) {
        return authService.verifyEmail(request);
    }

    @PostMapping("/resend-verification")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void resendVerification(@Valid @RequestBody ResendVerificationRequest request) {
        authService.resendVerification(request);
    }

    @PostMapping("/forgot-password")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void forgotPassword(@Valid @RequestBody ForgotPasswordRequest request) {
        authService.forgotPassword(request);
    }

    @PostMapping("/reset-password")
    public AuthResponse resetPassword(@Valid @RequestBody ResetPasswordRequest request) {
        return authService.resetPassword(request);
    }

    @PostMapping("/google")
    public AuthResponse loginWithGoogle(@Valid @RequestBody GoogleLoginRequest request) {
        return authService.loginWithGoogle(request);
    }

    @GetMapping("/me")
    public AuthResponse me(@AuthenticationPrincipal CustomUserDetails userDetails) {
        return authService.me(userDetails);
    }
}
