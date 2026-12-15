package com.snaplink.controller;

import com.snaplink.dto.request.ShortenLinkRequest;
import com.snaplink.dto.response.ShortenLinkResponse;
import com.snaplink.service.LinkManagementService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class LinkManagementController {
    private final LinkManagementService linkManagementService;

    @PostMapping("/shorten")
    public ResponseEntity<ShortenLinkResponse> createShortUrl(@Valid @RequestBody ShortenLinkRequest request, Principal principal) {
        ShortenLinkResponse shortenLinkResponse = linkManagementService.shortenUrl(request, principal);
        return ResponseEntity.ok(shortenLinkResponse);
    }

    @PatchMapping("/{shortUrl}")
    public ResponseEntity<ShortenLinkResponse> editOriginalUrl(
            @Valid @RequestBody ShortenLinkRequest request,
            Principal principal,
            @PathVariable String shortUrl
            ) {
        ShortenLinkResponse shortenLinkResponse = linkManagementService.editOriginalUrl(request, principal, shortUrl);
        return ResponseEntity.ok(shortenLinkResponse);
    }

    @DeleteMapping("/{shortUrl}")
    public ResponseEntity<Void> deleteUrlMapping(
            Principal principal,
            @PathVariable String shortUrl
    ) {
        linkManagementService.deleteUrlMapping(principal, shortUrl);
        return ResponseEntity.noContent().build();
    }
}
