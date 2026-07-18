package mg.findme.findmebackend.controller;

import jakarta.validation.Valid;
import mg.findme.findmebackend.model.dto.AuthResponse;
import mg.findme.findmebackend.model.dto.UpdateProfileRequest;
import mg.findme.findmebackend.security.CustomUserDetails;
import mg.findme.findmebackend.service.UserService;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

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

    @PostMapping("/me/avatar")
    public AuthResponse.UserInfo uploadAvatar(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam("file") MultipartFile file
    ) {
        return userService.updateAvatar(userDetails.user(), file);
    }

    @DeleteMapping("/me/avatar")
    public AuthResponse.UserInfo removeAvatar(
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {
        return userService.removeAvatar(userDetails.user());
    }
}
