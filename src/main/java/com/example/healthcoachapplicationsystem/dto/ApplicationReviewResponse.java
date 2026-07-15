package com.example.healthcoachapplicationsystem.dto;

import com.example.healthcoachapplicationsystem.enums.ReviewDecision;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationReviewResponse {
    private Long id;
    private Long applicationId;
    private Long reviewerId;
    private ReviewDecision decision;
    private String notes;
    private LocalDateTime reviewedAt;
}
