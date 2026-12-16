package com.snaplink.repository;

import com.snaplink.entity.UrlMapping;
import com.snaplink.entity.User;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UrlMappingRepository extends JpaRepository<UrlMapping, Long> {
    List<UrlMapping> findByUser(User user);
    Optional<UrlMapping> findByShortUrl(String shortUrl);

    Optional<UrlMapping> findByShortUrlAndUser_Username(
            String shortUrl, String username
    );

    @Modifying
    @Query("""
        UPDATE UrlMapping u
        SET u.originalUrl = :originalUrl
        WHERE u.shortUrl = :shortUrl
        AND u.user.id IN (
            SELECT usr.id
            FROM User usr
            WHERE usr.username = :username
        )
        """)
    int updateOriginalUrl(
            @Param("shortUrl") String shortUrl,
            @Param("username") String username,
            @Param("originalUrl") String originalUrl
    );

    @Modifying
    @Query("UPDATE UrlMapping SET clickCount = clickCount + 1 WHERE shortUrl = :shortUrl")
    int incrementClickCount(@Param("shortUrl") String shortUrl);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<UrlMapping> findForUpdateByShortUrlAndUser_Username(
            String shortUrl, String username);
}
