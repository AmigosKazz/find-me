package mg.findme.findmebackend.service;

import mg.findme.findmebackend.exception.EmailAlreadyExistsException;
import mg.findme.findmebackend.exception.UsernameAlreadyExistsException;
import mg.findme.findmebackend.model.dto.AuthResponse;
import mg.findme.findmebackend.model.dto.LoginRequest;
import mg.findme.findmebackend.model.dto.RegisterRequest;
import mg.findme.findmebackend.model.entity.User;
import mg.findme.findmebackend.model.enums.Role;
import mg.findme.findmebackend.repository.UserRepository;
import mg.findme.findmebackend.security.CustomUserDetails;
import mg.findme.findmebackend.security.JwtService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService,
            AuthenticationManager authenticationManager
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
        this.authenticationManager = authenticationManager;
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

        User user = User.builder()
                .email(email)
                .username(username)
                .password(passwordEncoder.encode(request.password()))
                .role(Role.USER)
                .build();

        userRepository.save(user);

        CustomUserDetails userDetails = new CustomUserDetails(user);
        String token = jwtService.generateToken(userDetails);
        return toAuthResponse(token, user);
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByEmailOrUsername(request.emailOrUsername())
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getEmail(), request.password())
        );

        CustomUserDetails userDetails = new CustomUserDetails(user);
        String token = jwtService.generateToken(userDetails);
        return toAuthResponse(token, user);
    }

    public AuthResponse me(CustomUserDetails userDetails) {
        return toAuthResponse(null, userDetails.user());
    }

    private AuthResponse toAuthResponse(String token, User user) {
        return new AuthResponse(
                token,
                new AuthResponse.UserInfo(user.getId(), user.getEmail(), user.getUsername(), user.getRole())
        );
    }
}
