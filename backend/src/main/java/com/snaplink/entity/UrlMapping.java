package com.snaplink.entity;

import jakarta.persistence.*;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Getter
@Setter
@NoArgsConstructor
public class UrlMapping {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 2048)
    private String originalUrl;

    @Column(nullable = false, unique = true, length = 8)
    private String shortUrl;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private Long clickCount = 0L;

    @ManyToOne(optional = false)
    @JoinColumn(nullable = false)
    private User user;

    @OneToMany(mappedBy = "urlMapping", cascade = CascadeType.REMOVE)
    private List<ClickEvent> clickEvents = new ArrayList<>();

    @Builder
    public UrlMapping(String originalLink, String shortenedLink, User user) {
        this.originalUrl = originalLink;
        this.shortUrl = shortenedLink;
        this.user = user;
    }
}

