package com.example.healthcoachapplicationsystem.service;

import com.example.healthcoachapplicationsystem.dto.ApplicationReviewRequest;
import com.example.healthcoachapplicationsystem.dto.ApplicationReviewResponse;
import com.example.healthcoachapplicationsystem.enums.ApplicationStatus;
import com.example.healthcoachapplicationsystem.enums.ReviewDecision;
import com.example.healthcoachapplicationsystem.exception.BadRequestException;
import com.example.healthcoachapplicationsystem.exception.ResourceNotFoundException;
import com.example.healthcoachapplicationsystem.mapper.ApplicationReviewMapper;
import com.example.healthcoachapplicationsystem.model.Application;
import com.example.healthcoachapplicationsystem.model.ApplicationReview;
import com.example.healthcoachapplicationsystem.model.Users;
import com.example.healthcoachapplicationsystem.repository.ApplicationRepository;
import com.example.healthcoachapplicationsystem.repository.ApplicationReviewRepository;
import com.example.healthcoachapplicationsystem.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationReviewService {

    @Autowired
    private ApplicationReviewRepository reviewRepository;

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ApplicationReviewMapper reviewMapper;

    @Autowired
    private NotificationService notificationService;

    public List<ApplicationReviewResponse> getReviewsByApplicationId(Long applicationId) {
        if (!applicationRepository.existsById(applicationId)) {
            throw new ResourceNotFoundException("Application not found with id: " + applicationId);
        }
        return reviewRepository.findByApplicationId(applicationId).stream()
                .map(reviewMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public ApplicationReviewResponse addReview(Long applicationId, ApplicationReviewRequest request) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + applicationId));

        if (application.getStatus() == ApplicationStatus.APPROVED || application.getStatus() == ApplicationStatus.REJECTED) {
            throw new BadRequestException("Application is already finalized");
        }

        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        Users reviewer = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Reviewer not found"));

        ApplicationReview review = reviewMapper.toEntity(request, application, reviewer);
        review = reviewRepository.save(review);

        if (request.getDecision() == ReviewDecision.APPROVED) {
            application.setStatus(ApplicationStatus.APPROVED);
        } else if (request.getDecision() == ReviewDecision.REJECTED) {
            application.setStatus(ApplicationStatus.REJECTED);
        }
        applicationRepository.save(application);

        String message = (request.getDecision() == ReviewDecision.APPROVED) ?
                "Your application for cycle " + application.getApplicationCycle() + " has been APPROVED by the reviewer." :
                "Your application for cycle " + application.getApplicationCycle() + " has been REJECTED by the reviewer.";

        notificationService.createNotification(application.getApplicant(), application, message);

        return reviewMapper.toResponse(review);
    }
}
