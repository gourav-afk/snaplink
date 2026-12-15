package com.snaplink.controller;

import com.snaplink.dto.response.ClickEventsResponse;
import com.snaplink.dto.response.ShortenLinkResponse;
import com.snaplink.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/dashboard/analytics")
@RequiredArgsConstructor
public class AnalyticsController {
    private final AnalyticsService analyticsService;

    @GetMapping("/{shortUrl}")
    public ResponseEntity<List<ClickEventsResponse>> urlAnalytics(
            Principal principal,
            @PathVariable String shortUrl,
            @RequestParam(value = "startDate", required = false) String startDate,
            @RequestParam(value = "endDate", required = false) String endDate) {
        List<ClickEventsResponse> clickEventsResponses = analyticsService.urlAnalytics(principal, shortUrl, startDate, endDate);
        return ResponseEntity.ok(clickEventsResponses);
    }


    @GetMapping("/myurls")
    public ResponseEntity<List<ShortenLinkResponse>> fetchUserUrls(Principal principal) {
        List<ShortenLinkResponse> myUrls = analyticsService.fetchUserUrls(principal);
        return ResponseEntity.ok(myUrls);
    }

    @GetMapping("/totalclicks")
    public ResponseEntity<List<ClickEventsResponse>> totalClicksAnalytics(
            @RequestParam(value = "startDate", required = false) String startDate,
            @RequestParam(value = "endDate", required = false) String endDate,
            Principal principal
    ) {
        List<ClickEventsResponse> clickEventsResponses = analyticsService.totalClicksAnalytics(principal, startDate, endDate);
        return ResponseEntity.ok(clickEventsResponses);
    }



}
