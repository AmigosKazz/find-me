package mg.findme.findmebackend.model.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import mg.findme.findmebackend.model.enums.ProfileType;

public record RegisterRequest(
        @NotBlank @Email String email,
        @NotBlank
        @Pattern(regexp = "^[a-z0-9._-]{3,30}$",
                message = "username must be 3-30 chars, lowercase letters, digits, dot, underscore or dash")
        String username,
        @NotBlank @Size(min = 8, max = 100) String password,
        ProfileType profileType
) { }
