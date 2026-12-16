package com.snaplink.service;

import com.snaplink.dto.request.ShortenLinkRequest;
import com.snaplink.dto.response.ShortenLinkResponse;
import com.snaplink.entity.UrlMapping;
import com.snaplink.entity.User;
import com.snaplink.exception.ResourceNotFoundException;
import com.snaplink.repository.UrlMappingRepository;
import com.snaplink.repository.UserRepository;
import jakarta.transaction.Transactional;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;

import java.security.Principal;
import java.sql.SQLException;
import java.util.Random;

@Service
@RequiredArgsConstructor
public class LinkManagementService {
    private final UserRepository userRepository;
    private final UrlMappingRepository urlMappingRepository;

    public ShortenLinkResponse shortenUrl(
            ShortenLinkRequest request, Principal principal) {

        String originalUrl = request.getOriginalUrl();

        User user = userRepository
                .findByUsername(principal.getName())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "User not found " + principal.getName()));

        for (int i = 0; i < 5; i++) {

            String shortenedUrl = generateShortUrl();

            UrlMapping urlMapping = UrlMapping.builder()
                    .originalLink(originalUrl)
                    .shortenedLink(shortenedUrl)
                    .user(user)
                    .build();

            try {
                urlMapping = urlMappingRepository.save(urlMapping);
            } catch (DataIntegrityViolationException exception) {

                Throwable cause = exception.getMostSpecificCause();

                if (cause instanceof SQLException sqlException
                        && sqlException.getErrorCode() == 1062) {
                    continue;
                }

                throw exception;
            }

            return toShortenLinkResponse(urlMapping);
        }

        throw new IllegalStateException(
                "Failed to generate a unique short URL after 5 attempts");
    }

    private String generateShortUrl() {
        Random random = new Random();
        String characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ" + "1234567890" + "abcdefghijklmnopqrstuvwxyz";

        StringBuilder shortUrl = new StringBuilder(8);

        for (int i = 0; i < 8; i++) {
            shortUrl.append(characters.charAt(random.nextInt(characters.length())));
        }
        return shortUrl.toString();
    }

    private ShortenLinkResponse toShortenLinkResponse(UrlMapping urlMapping){
        return ShortenLinkResponse.builder()
                .id(urlMapping.getId())
                .originalUrl(urlMapping.getOriginalUrl())
                .shortenUrl(urlMapping.getShortUrl())
                .createdAt(urlMapping.getCreatedAt())
                .username(urlMapping.getUser().getUsername())
                .totalClicks(urlMapping.getClickCount())
                .build();
    }

    @Transactional
    public ShortenLinkResponse editOriginalUrl(
            ShortenLinkRequest request,
            Principal principal,
            String shortUrl
    ) {
        String originalUrl = request.getOriginalUrl();
        String username = principal.getName();

        int affectedRows = urlMappingRepository.updateOriginalUrl(
                shortUrl, username, originalUrl
        );

        if (affectedRows == 0)
            throw new ResourceNotFoundException("Short URL not found");

        UrlMapping updatedUrlMapping = urlMappingRepository
                .findByShortUrlAndUser_Username(shortUrl, username)
                .orElseThrow(() -> new IllegalStateException(
                        "URL mapping missing after successful update"
                ));

        return toShortenLinkResponse(updatedUrlMapping);
    }

    @Transactional
    public void deleteUrlMapping(Principal principal, String shortUrl) {

        UrlMapping urlMapping = urlMappingRepository
                .findForUpdateByShortUrlAndUser_Username(shortUrl, principal.getName())
                .orElseThrow(() -> new ResourceNotFoundException("URL mapping not found " + principal.getName()));

        urlMappingRepository.delete(urlMapping);
    }
}
