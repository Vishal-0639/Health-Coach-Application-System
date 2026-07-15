package com.example.healthcoachapplicationsystem.dto;

import com.example.healthcoachapplicationsystem.enums.ReviewDecision;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationReviewRequest {
    private ReviewDecision decision;
    private String notes;
}
