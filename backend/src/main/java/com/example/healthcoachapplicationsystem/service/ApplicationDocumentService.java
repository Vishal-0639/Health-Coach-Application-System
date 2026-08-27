package com.example.healthcoachapplicationsystem.service;

import com.example.healthcoachapplicationsystem.dto.ApplicationDocumentResponse;
import com.example.healthcoachapplicationsystem.enums.Role;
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
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.nio.file.Files;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;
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

    public List<ApplicationDocumentResponse> getDocumentsByApplicationId(Long applicationId) {
        if (!applicationRepository.existsById(applicationId)) {
            throw new ResourceNotFoundException("Application not found with id: " + applicationId);
        }
        return documentRepository.findByApplicationId(applicationId).stream()
                .map(documentMapper::toResponse)
                .collect(Collectors.toList());
    }

    public ApplicationDocumentResponse addDocument(Long applicationId, MultipartFile file, String documentName) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + applicationId));

        if (!application.getApplicant().getId().equals(user.getId())) {
            throw new BadRequestException("You are not authorized to upload documents for this application");
        }

        if (file.isEmpty()) {
            throw new BadRequestException("File is required");
        }

        String contentType = file.getContentType();
        if (contentType == null || (!contentType.equals("application/pdf") && 
                                     !contentType.equals("image/jpeg") && 
                                     !contentType.equals("image/jpg") && 
                                     !contentType.equals("image/png"))) {
            throw new BadRequestException("Only PDF, JPG, JPEG and PNG files are allowed.");
        }

        if (file.getSize() > 5 * 1024 * 1024) {
            throw new BadRequestException("File size must not exceed 5 MB.");
        }

        try {
            String originalFileName = file.getOriginalFilename();
            if (originalFileName == null) {
                originalFileName = "unnamed";
            }
            originalFileName = originalFileName.replaceAll("[^a-zA-Z0-9._-]", "_");
            String uniqueFileName = UUID.randomUUID().toString() + "-" + originalFileName;

            File uploadDir = new File("uploads/applications/" + applicationId + "/documents").getAbsoluteFile();
            if (!uploadDir.exists()) {
                Files.createDirectories(uploadDir.toPath());
            }

            File targetFile = new File(uploadDir, uniqueFileName);
            Files.copy(file.getInputStream(), targetFile.toPath(), StandardCopyOption.REPLACE_EXISTING);

            String fileUrl = "uploads/applications/" + applicationId + "/documents/" + uniqueFileName;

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
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        ApplicationDocument doc = documentRepository.findById(documentId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + documentId));

        if (!doc.getApplication().getApplicant().getId().equals(user.getId())) {
            throw new BadRequestException("You are not authorized to delete this document");
        }

        try {
            File file = new File(doc.getFileUrl()).getAbsoluteFile();
            if (file.exists()) {
                file.delete();
            }
        } catch (Exception e) {
            System.err.println("Warning: Failed to delete local file: " + e.getMessage());
        }

        documentRepository.delete(doc);
    }

    public ResponseEntity<Resource> viewDocumentFile(Long documentId) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Users user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        ApplicationDocument doc = documentRepository.findById(documentId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + documentId));

        if (user.getRole() == Role.APPLICANT) {
            if (!doc.getApplication().getApplicant().getId().equals(user.getId())) {
                throw new BadRequestException("You are not authorized to view this document");
            }
        }

        File file = new File(doc.getFileUrl()).getAbsoluteFile();
        if (!file.exists()) {
            throw new ResourceNotFoundException("Physical file not found on disk");
        }

        Resource resource = new FileSystemResource(file);

        String contentType = "application/octet-stream";
        String lower = doc.getFileUrl().toLowerCase();
        if (lower.endsWith(".pdf")) {
            contentType = "application/pdf";
        } else if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) {
            contentType = "image/jpeg";
        } else if (lower.endsWith(".png")) {
            contentType = "image/png";
        }

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + doc.getDocumentName() + "\"")
                .body(resource);
    }
}
