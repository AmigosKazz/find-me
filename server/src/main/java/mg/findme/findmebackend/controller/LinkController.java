package mg.findme.findmebackend.controller;

import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import mg.findme.findmebackend.model.dto.CreateLinkRequest;
import mg.findme.findmebackend.model.dto.LinkPreviewResponse;
import mg.findme.findmebackend.model.dto.LinkResponse;
import mg.findme.findmebackend.model.dto.ReorderLinksRequest;
import mg.findme.findmebackend.model.dto.UpdateLinkRequest;
import mg.findme.findmebackend.model.dto.UploadResponse;
import mg.findme.findmebackend.security.CustomUserDetails;
import mg.findme.findmebackend.service.LinkPreviewService;
import mg.findme.findmebackend.service.LinkService;
import mg.findme.findmebackend.service.MediaStorageService;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/links")
public class LinkController {

    private final LinkService linkService;
    private final MediaStorageService mediaStorageService;
    private final LinkPreviewService linkPreviewService;

    public LinkController(
            LinkService linkService,
            MediaStorageService mediaStorageService,
            LinkPreviewService linkPreviewService
    ) {
        this.linkService = linkService;
        this.mediaStorageService = mediaStorageService;
        this.linkPreviewService = linkPreviewService;
    }

    @GetMapping
    public List<LinkResponse> list(@AuthenticationPrincipal CustomUserDetails userDetails) {
        return linkService.list(userDetails.getId());
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public LinkResponse create(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody CreateLinkRequest request
    ) {
        return linkService.create(userDetails.getId(), request);
    }

    @PostMapping("/uploads")
    public UploadResponse upload(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam("file") MultipartFile file
    ) {
        return new UploadResponse(mediaStorageService.uploadImage(userDetails.getId(), file, "blocks"));
    }

    @GetMapping("/unfurl")
    public LinkPreviewResponse unfurl(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @RequestParam("url") String url
    ) {
        return linkPreviewService.preview(userDetails.getId(), url);
    }

    @PatchMapping("/reorder")
    public List<LinkResponse> reorder(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @Valid @RequestBody ReorderLinksRequest request
    ) {
        return linkService.reorder(userDetails.getId(), request);
    }

    @PatchMapping("/{id}")
    public LinkResponse update(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID id,
            @Valid @RequestBody UpdateLinkRequest request
    ) {
        return linkService.update(userDetails.getId(), id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @AuthenticationPrincipal CustomUserDetails userDetails,
            @PathVariable UUID id
    ) {
        linkService.delete(userDetails.getId(), id);
    }
}
