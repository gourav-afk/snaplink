package com.snaplink.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@Builder
public class PlatformStatsResponse {
    private long totalLinks;
    private long totalClicks;
}
