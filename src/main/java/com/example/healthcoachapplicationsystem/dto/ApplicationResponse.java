package com.example.healthcoachapplicationsystem.dto;

import com.example.healthcoachapplicationsystem.enums.ApplicationStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationResponse {
    private Long id;
    private Integer experienceYears;
    private String applicationCycle;
    private ApplicationStatus status;
    private LocalDateTime submissionDate;
    private Long applicantId;
}
