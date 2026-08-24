package com.example.healthcoachapplicationsystem.service;

import com.example.healthcoachapplicationsystem.dto.ApplicationDocumentResponse;
import com.example.healthcoachapplicationsystem.exception.BadRequestException;
import com.example.healthcoachapplicationsystem.exception.ResourceNotFoundException;
import com.example.healthcoachapplicationsystem.mapper.ApplicationDocumentMapper;
import com.example.healthcoachapplicationsystem.model.Application;
import com.example.healthcoachapplicationsystem.model.ApplicationDocument;
import com.example.healthcoachapplicationsystem.model.Users;
import com.example.healthcoachapplicationsystem.repository.ApplicationDocumentRepository;
import com.example.healthcoachapplicationsystem.repository.ApplicationRepository;
import com.example.healthcoachapplicationsystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationDocumentService {

    @Autowired
    private ApplicationDocumentRepository documentRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ApplicationDocumentMapper documentMapper;

    @Autowired
    private S3Service s3Service;

    public List<ApplicationDocumentResponse> getDocumentsByApplicationId(Long applicationId) {
        if (!applicationRepository.existsById(applicationId)) {
            throw new ResourceNotFoundException("Application not found with id: " + applicationId);
        }
        return documentRepository.findByApplicationId(applicationId).stream()
                .map(documentMapper::toResponse)
                .collect(Collectors.toList());
    }

    public ApplicationDocumentResponse addDocument(Long applicationId, MultipartFile file, String documentName) {
        // 1. Identify logged-in user
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // 2. Fetch application
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + applicationId));

        // 3. Verify application belongs to the logged-in applicant
        if (!application.getApplicant().getId().equals(user.getId())) {
            throw new BadRequestException("You are not authorized to upload documents for this application");
        }

        // 4. Validate file
        if (file.isEmpty()) {
            throw new BadRequestException("File is required");
        }

        String contentType = file.getContentType();
        if (contentType == null || (!contentType.equals("application/pdf") && 
                                     !contentType.equals("image/jpeg") && 
                                     !contentType.equals("image/jpg") && 
                                     !contentType.equals("image/png"))) {
            throw new BadRequestException("Only PDF, JPG, JPEG, and PNG files are allowed");
        }

        // Limit file size to 5MB (5 * 1024 * 1024 bytes)
        if (file.getSize() > 5 * 1024 * 1024) {
            throw new BadRequestException("File size exceeds the limit of 5MB");
        }

        try {
            // 5. Upload to S3
            String fileUrl = s3Service.uploadFile(applicationId, file);

            // 6. Create ApplicationDocument
            ApplicationDocument doc = ApplicationDocument.builder()
                    .application(application)
                    .documentName(documentName)
                    .fileUrl(fileUrl)
                    .build();

            doc = documentRepository.save(doc);
            return documentMapper.toResponse(doc);
        } catch (Exception e) {
            System.err.println("Error during document upload: " + e.getMessage());
            e.printStackTrace();
            throw new BadRequestException("Failed to upload document. Please try again.");
        }
    }

    public void deleteDocument(Long documentId) {
        // 1. Identify logged-in user
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        // 2. Find document
        ApplicationDocument doc = documentRepository.findById(documentId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + documentId));

        // 3. Verify ownership (only the applicant who owns the application can delete)
        if (!doc.getApplication().getApplicant().getId().equals(user.getId())) {
            throw new BadRequestException("You are not authorized to delete this document");
        }

        // 4. Delete from S3
        s3Service.deleteFile(doc.getFileUrl());

        // 5. Delete from DB
        documentRepository.delete(doc);
    }
}
