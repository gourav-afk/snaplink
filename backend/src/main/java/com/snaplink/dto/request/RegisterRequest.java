package com.snaplink.dto.request;

import jakarta.validation.constraints.*;
import lombok.*;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RegisterRequest {

    @NotBlank(message = "Username is required")
    @Size(min = 3, max = 30,
            message = "Username must contain 3 to 30 characters")
    @Pattern(regexp = "^[a-zA-Z0-9_]+$",
            message = "Username contains invalid characters")
    private String username;


    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email address")
    @Size(max = 254, message = "Email is too long")
    private String email;


    @NotBlank(message = "Password is required")
    @Size(min = 8,
            message = "Password must contain at least 8 characters")
    private String password;
}