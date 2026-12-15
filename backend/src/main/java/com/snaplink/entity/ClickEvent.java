package com.snaplink.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ClickEvent {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private LocalDateTime clickTime;

    @ManyToOne(optional = false)
    @JoinColumn(nullable = false)
    private UrlMapping urlMapping;

    @Builder
    public ClickEvent(LocalDateTime clickTime, UrlMapping urlMapping) {
        this.clickTime = clickTime;
        this.urlMapping = urlMapping;
    }
}
