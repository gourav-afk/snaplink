package com.snaplink.service;

import com.snaplink.dto.response.PlatformStatsResponse;
import com.snaplink.repository.ClickEventRepository;
import com.snaplink.repository.UrlMappingRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PlatformService {
    private final UrlMappingRepository urlMappingRepository;
    private final ClickEventRepository clickEventRepository;

    public PlatformStatsResponse getPlatformStats() {
        long totalLinks = urlMappingRepository.count();
        long totalClicks = clickEventRepository.count();

        return PlatformStatsResponse.builder()
                .totalClicks(totalClicks)
                .totalLinks(totalLinks)
                .build();
    }
}
