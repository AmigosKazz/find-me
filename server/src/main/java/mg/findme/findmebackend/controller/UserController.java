package mg.findme.findmebackend.controller;

import jakarta.validation.Valid;
import mg.findme.findmebackend.model.dto.AuthResponse;
import mg.findme.findmebackend.model.dto.UpdateProfileRequest;
import mg.findme.findmebackend.security.CustomUserDetails;
import mg.findme.findmebackend.service.UserService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @PatchMapping("/me")
    public AuthResponse.UserInfo updateProfile(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody UpdateProfileRequest request
    ) {
        return userService.updateProfile(userDetails.user(), request);
    }
}
