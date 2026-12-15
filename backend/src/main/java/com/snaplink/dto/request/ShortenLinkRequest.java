package com.snaplink.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.hibernate.validator.constraints.URL;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class ShortenLinkRequest {

    @NotBlank(message = "URL is required")
    @URL(
            regexp = "(?i)^https?://.*$",
            message = "Invalid HTTP or HTTPS URL"
    )
    @Size(max = 2048, message = "URL is too long")
    private String originalUrl;
}