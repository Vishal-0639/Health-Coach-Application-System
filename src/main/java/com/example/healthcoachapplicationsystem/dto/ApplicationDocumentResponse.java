package com.example.healthcoachapplicationsystem.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationDocumentResponse {
    private Long id;
    private Long applicationId;
    private String documentName;
    private String fileUrl;
}
