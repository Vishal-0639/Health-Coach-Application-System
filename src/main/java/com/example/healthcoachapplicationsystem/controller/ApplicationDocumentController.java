package com.example.healthcoachapplicationsystem.controller;

import com.example.healthcoachapplicationsystem.dto.ApplicationDocumentRequest;
import com.example.healthcoachapplicationsystem.dto.ApplicationDocumentResponse;
import com.example.healthcoachapplicationsystem.service.ApplicationDocumentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
public class ApplicationDocumentController {

    @Autowired
    private ApplicationDocumentService documentService;

    @GetMapping("/documents/application/{applicationId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'REVIEWER', 'APPLICANT')")
    public ResponseEntity<List<ApplicationDocumentResponse>> getDocumentsByApplicationId(@PathVariable Long applicationId) {
        return ResponseEntity.ok(documentService.getDocumentsByApplicationId(applicationId));
    }

    @PostMapping("/documents/application/{applicationId}")
    @PreAuthorize("hasRole('APPLICANT')")
    public ResponseEntity<ApplicationDocumentResponse> addDocument(@PathVariable Long applicationId, @RequestBody ApplicationDocumentRequest doc) {
        return ResponseEntity.ok(documentService.addDocument(applicationId, doc));
    }

    @DeleteMapping("/documents/{id}")
    @PreAuthorize("hasRole('APPLICANT')")
    public ResponseEntity<Void> deleteDocument(@PathVariable Long id) {
        documentService.deleteDocument(id);
        return ResponseEntity.noContent().build();
    }
}
