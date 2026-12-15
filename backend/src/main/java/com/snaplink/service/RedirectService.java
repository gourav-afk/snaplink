package com.snaplink.service;

import com.snaplink.entity.ClickEvent;
import com.snaplink.entity.UrlMapping;
import com.snaplink.exception.ResourceNotFoundException;
import com.snaplink.repository.ClickEventRepository;
import com.snaplink.repository.UrlMappingRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class RedirectService {
    private final UrlMappingRepository urlMappingRepository;
    private final ClickEventRepository clickEventRepository;

    @Transactional
    public String redirect(String shortUrl) {
        int affectedRows = urlMappingRepository.incrementClickCount(shortUrl);
        if(affectedRows == 0)
            throw new ResourceNotFoundException("Short url not found");

        UrlMapping urlMapping = urlMappingRepository.findByShortUrl(shortUrl)
                .orElseThrow(() ->
                        new IllegalStateException("URL mapping missing after successful increment"));


        ClickEvent clickEvent = ClickEvent.builder()
                .clickTime(LocalDateTime.now())
                .urlMapping(urlMapping)
                .build();

        clickEventRepository.save(clickEvent);
        return urlMapping.getOriginalUrl();
    }
}
