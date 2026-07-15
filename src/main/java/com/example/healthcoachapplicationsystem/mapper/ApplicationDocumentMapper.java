package com.example.healthcoachapplicationsystem.mapper;

import com.example.healthcoachapplicationsystem.dto.ApplicationDocumentRequest;
import com.example.healthcoachapplicationsystem.dto.ApplicationDocumentResponse;
import com.example.healthcoachapplicationsystem.model.ApplicationDocument;
import org.springframework.stereotype.Component;

@Component
public class ApplicationDocumentMapper {

    public ApplicationDocument toEntity(ApplicationDocumentRequest request) {
        if (request == null) {
            return null;
        }
        ApplicationDocument document = new ApplicationDocument();
        document.setDocumentName(request.getDocumentName());
        document.setFileUrl(request.getFileUrl());
        return document;
    }

    public ApplicationDocumentResponse toResponse(ApplicationDocument document) {
        if (document == null) {
            return null;
        }
        return ApplicationDocumentResponse.builder()
                .id(document.getId())
                .applicationId(document.getApplication() != null ? document.getApplication().getId() : null)
                .documentName(document.getDocumentName())
                .fileUrl(document.getFileUrl())
                .build();
    }
}
