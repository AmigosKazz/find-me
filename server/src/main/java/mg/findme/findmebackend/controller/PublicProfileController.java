package mg.findme.findmebackend.controller;

import mg.findme.findmebackend.model.dto.PublicProfileResponse;
import mg.findme.findmebackend.service.PublicProfileService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/public")
public class PublicProfileController {

    private final PublicProfileService publicProfileService;

    public PublicProfileController(PublicProfileService publicProfileService) {
        this.publicProfileService = publicProfileService;
    }

    @GetMapping("/{username}")
    public PublicProfileResponse profile(@PathVariable String username) {
        return publicProfileService.getByUsername(username);
    }
}
