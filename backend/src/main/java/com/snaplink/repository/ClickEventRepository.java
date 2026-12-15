package com.snaplink.repository;

import com.snaplink.entity.ClickEvent;
import com.snaplink.entity.UrlMapping;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface ClickEventRepository extends JpaRepository<ClickEvent, Long> {
    List<ClickEvent> findByUrlMappingAndClickTimeBetween(UrlMapping urlMapping, LocalDateTime startDateTime, LocalDateTime endDateTime);
    List<ClickEvent> findByUrlMappingInAndClickTimeBetween(List<UrlMapping> urlMapping, LocalDateTime startDateTime, LocalDateTime endDateTime);

    List<ClickEvent> findByUrlMapping(UrlMapping urlMapping);

    List<ClickEvent> findByUrlMappingAndClickTimeGreaterThanEqualAndClickTimeLessThan(UrlMapping urlMapping, LocalDateTime startDateTime, LocalDateTime endDateTime);

    List<ClickEvent> findByUrlMapping_User_Username(
            String username
    );

    List<ClickEvent> findByUrlMapping_User_UsernameAndClickTimeGreaterThanEqualAndClickTimeLessThan(
            String username,
            LocalDateTime startDateTime,
            LocalDateTime endDateTime
    );
}
