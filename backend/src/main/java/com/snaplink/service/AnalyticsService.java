package com.snaplink.service;

import com.snaplink.dto.response.ClickEventsResponse;
import com.snaplink.dto.response.ShortenLinkResponse;
import com.snaplink.entity.ClickEvent;
import com.snaplink.entity.UrlMapping;
import com.snaplink.entity.User;
import com.snaplink.exception.BadRequestException;
import com.snaplink.exception.ResourceNotFoundException;
import com.snaplink.repository.ClickEventRepository;
import com.snaplink.repository.UrlMappingRepository;
import com.snaplink.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.security.Principal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeParseException;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AnalyticsService {
    private final UrlMappingRepository urlMappingRepository;
    private final ClickEventRepository clickEventRepository;
    private final UserRepository userRepository;

    private record DateRange(
            LocalDateTime start,
            LocalDateTime end
    ) {}

    private DateRange parseDateRange(String startDate, String endDate) {
        if (startDate == null && endDate == null) {
            return null;
        }

        if (startDate == null || endDate == null) {
            throw new BadRequestException(
                    "Both start date and end date must be supplied"
            );
        }

        LocalDate start;
        LocalDate end;

        try {
            start = LocalDate.parse(startDate);
            end = LocalDate.parse(endDate);
        } catch (DateTimeParseException exception) {
            throw new BadRequestException("Invalid date format");
        }
        
        if (start.isAfter(LocalDate.now()) ||
                end.isAfter(LocalDate.now())) {
            throw new BadRequestException("Future dates are not allowed");
        }

        if (start.isAfter(end)) {
            throw new BadRequestException(
                    "Start date cannot be after end date"
            );
        }

        return new DateRange(
                start.atStartOfDay(),
                end.plusDays(1).atStartOfDay()
        );
    }

    public List<ClickEventsResponse> urlAnalytics(
            Principal principal, String shortUrl, String startDate, String endDate) {

        String username = principal.getName();

        UrlMapping urlMapping = urlMappingRepository
                .findByShortUrlAndUser_Username(shortUrl, username)
                .orElseThrow(() ->
                        new ResourceNotFoundException("Short URL not found"));


        DateRange dateRange = parseDateRange(startDate, endDate);

        if (dateRange == null) {
            List<ClickEvent> clickEventList =
                    clickEventRepository.findByUrlMapping(urlMapping);

            return aggregateDailyClicks(clickEventList);
        }

        List<ClickEvent> clickEventList =
                clickEventRepository
                        .findByUrlMappingAndClickTimeGreaterThanEqualAndClickTimeLessThan(
                                urlMapping, dateRange.start, dateRange.end);

        return aggregateDailyClicks(clickEventList);
    }

    private List<ClickEventsResponse> aggregateDailyClicks(List<ClickEvent> clickEventList) {
        Map<LocalDate, Long> dailyClicks = new TreeMap<>();

        for(ClickEvent clickEvent : clickEventList) {
            LocalDate localDate = clickEvent.getClickTime().toLocalDate();
            dailyClicks.put(
                    localDate,
                    dailyClicks.getOrDefault(localDate, 0L) + 1L
            );
        }

        List<ClickEventsResponse> clickEventsResponses = new ArrayList<>();
        for(Map.Entry<LocalDate, Long> entry : dailyClicks.entrySet()) {
            ClickEventsResponse clickEventsResponse = ClickEventsResponse.builder()
                    .clickCount(entry.getValue())
                    .clickDate(entry.getKey())
                    .build();

            clickEventsResponses.add(clickEventsResponse);
        }

        return clickEventsResponses;
    }

    public List<ShortenLinkResponse> fetchUserUrls(Principal principal) {
        User user = userRepository
                .findByUsername(principal.getName())
                .orElseThrow(() -> new ResourceNotFoundException("User not found " + principal.getName()));

        List<UrlMapping> urlMappings = urlMappingRepository.findByUser(user);
        List<ShortenLinkResponse> shortenUrls = new ArrayList<>();

        urlMappings.forEach(urlMapping -> shortenUrls.add(toShortenLinkResponse(urlMapping)));

        return shortenUrls;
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

    public List<ClickEventsResponse> totalClicksAnalytics(
            Principal principal, String startDate, String endDate) {

        String username = principal.getName();
        List<ClickEvent> clickEvents;

        DateRange dateRange = parseDateRange(startDate, endDate);

        if (dateRange == null) {
            clickEvents = clickEventRepository
                    .findByUrlMapping_User_Username(username);

        } else {
            clickEvents = clickEventRepository
                    .findByUrlMapping_User_UsernameAndClickTimeGreaterThanEqualAndClickTimeLessThan(
                            username,
                            dateRange.start,
                            dateRange.end
                    );
        }
        return aggregateDailyClicks(clickEvents);
    }
}
