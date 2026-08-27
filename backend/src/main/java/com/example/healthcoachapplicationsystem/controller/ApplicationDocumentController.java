package com.example.healthcoachapplicationsystem.controller;

import com.example.healthcoachapplicationsystem.dto.ApplicationDocumentResponse;
import com.example.healthcoachapplicationsystem.service.ApplicationDocumentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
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

    @PostMapping(value = "/documents/application/{applicationId}", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @PreAuthorize("hasRole('APPLICANT')")
    public ResponseEntity<ApplicationDocumentResponse> addDocument(
            @PathVariable Long applicationId,
            @RequestParam("file") MultipartFile file,
            @RequestParam("documentName") String documentName) {
        return ResponseEntity.ok(documentService.addDocument(applicationId, file, documentName));
    }

    @DeleteMapping("/documents/{id}")
    @PreAuthorize("hasRole('APPLICANT')")
    public ResponseEntity<Void> deleteDocument(@PathVariable Long id) {
        documentService.deleteDocument(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/documents/{id}/view")
    @PreAuthorize("hasAnyRole('ADMIN', 'REVIEWER', 'APPLICANT')")
    public ResponseEntity<org.springframework.core.io.Resource> viewDocument(@PathVariable Long id) {
        return documentService.viewDocumentFile(id);
    }
}
