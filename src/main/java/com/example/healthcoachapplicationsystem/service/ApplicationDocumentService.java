package com.example.healthcoachapplicationsystem.service;

import com.example.healthcoachapplicationsystem.dto.ApplicationDocumentRequest;
import com.example.healthcoachapplicationsystem.dto.ApplicationDocumentResponse;
import com.example.healthcoachapplicationsystem.exception.ResourceNotFoundException;
import com.example.healthcoachapplicationsystem.mapper.ApplicationDocumentMapper;
import com.example.healthcoachapplicationsystem.model.Application;
import com.example.healthcoachapplicationsystem.model.ApplicationDocument;
import com.example.healthcoachapplicationsystem.repository.ApplicationDocumentRepository;
import com.example.healthcoachapplicationsystem.repository.ApplicationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationDocumentService {

    @Autowired
    private ApplicationDocumentRepository documentRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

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

    public ApplicationDocumentResponse addDocument(Long applicationId, ApplicationDocumentRequest request) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + applicationId));

        ApplicationDocument doc = documentMapper.toEntity(request);
        doc.setApplication(application);
        
        doc = documentRepository.save(doc);
        return documentMapper.toResponse(doc);
    }

    public void deleteDocument(Long documentId) {
        ApplicationDocument doc = documentRepository.findById(documentId)
                .orElseThrow(() -> new ResourceNotFoundException("Document not found with id: " + documentId));
        documentRepository.delete(doc);
    }
}
