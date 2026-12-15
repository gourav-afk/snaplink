package com.snaplink.dto.response;

import lombok.*;

import java.time.LocalDateTime;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ShortenLinkResponse {
    private Long id;
    private String originalUrl;
    private String shortenUrl;
    private LocalDateTime createdAt;
    private String username;
    private Long totalClicks;
}
