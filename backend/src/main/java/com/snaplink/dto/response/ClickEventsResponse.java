package com.snaplink.dto.response;

import lombok.*;

import java.time.LocalDate;

@Setter
@Getter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClickEventsResponse {
    Long clickCount;
    LocalDate clickDate;
}
