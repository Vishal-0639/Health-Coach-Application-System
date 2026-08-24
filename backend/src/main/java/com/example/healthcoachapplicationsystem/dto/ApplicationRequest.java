package com.example.healthcoachapplicationsystem.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationRequest {

    @NotNull(message = "Experience years is required")
    @Min(value = 0, message = "Experience years must be positive")
    private Integer experienceYears;

    @NotBlank(message = "Application cycle is required")
    private String applicationCycle;
}
