package com.example.healthcoachapplicationsystem.service;

import com.example.healthcoachapplicationsystem.enums.ApplicationStatus;
import com.example.healthcoachapplicationsystem.enums.Role;
import com.example.healthcoachapplicationsystem.enums.ReviewDecision;
import com.example.healthcoachapplicationsystem.exception.BadRequestException;
import com.example.healthcoachapplicationsystem.exception.ResourceNotFoundException;
import com.example.healthcoachapplicationsystem.model.Application;
import com.example.healthcoachapplicationsystem.model.ApplicationDocument;
import com.example.healthcoachapplicationsystem.model.ApplicationReview;
import com.example.healthcoachapplicationsystem.model.Users;
import com.example.healthcoachapplicationsystem.repository.ApplicationRepository;
import com.example.healthcoachapplicationsystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.ArrayList;
import java.util.List;

import com.example.healthcoachapplicationsystem.dto.ApplicationRequest;
import com.example.healthcoachapplicationsystem.dto.ApplicationResponse;
import com.example.healthcoachapplicationsystem.mapper.ApplicationMapper;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private NotificationService notificationService;

    @Autowired
    private ApplicationMapper applicationMapper;

    @Transactional
    public ApplicationResponse createApplication(ApplicationRequest request) {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Users applicant = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Applicant not found"));

        if (applicant.getRole() != Role.APPLICANT) {
            throw new BadRequestException("Only users with role APPLICANT can submit applications");
        }

        Application application = applicationMapper.toEntity(request);
        application.setApplicant(applicant);
        application.setStatus(ApplicationStatus.PENDING);
        application.setDocuments(new ArrayList<>());
        application.setReviews(new ArrayList<>());

        Application savedApp = applicationRepository.save(application);

        notificationService.createNotification(applicant, savedApp, 
                "Your application for cycle " + savedApp.getApplicationCycle() + " has been submitted successfully.");

        return applicationMapper.toResponse(savedApp);
    }

    public List<Application> getAllApplications() {
        return applicationRepository.findAll();
    }

    public List<Application> getMyApplications() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Users applicant = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Applicant not found"));
        return applicationRepository.findByApplicantId(applicant.getId());
    }

    public Application getApplicationById(Long id) {
        return applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
    }
}
