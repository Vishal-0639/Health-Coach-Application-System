package com.example.healthcoachapplicationsystem.mapper;

import com.example.healthcoachapplicationsystem.dto.ApplicationReviewRequest;
import com.example.healthcoachapplicationsystem.dto.ApplicationReviewResponse;
import com.example.healthcoachapplicationsystem.model.Application;
import com.example.healthcoachapplicationsystem.model.ApplicationReview;
import com.example.healthcoachapplicationsystem.model.Users;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;

@Component
public class ApplicationReviewMapper {

    public ApplicationReview toEntity(ApplicationReviewRequest request, Application application, Users reviewer) {
        if (request == null) {
            return null;
        }
        return ApplicationReview.builder()
                .application(application)
                .reviewer(reviewer)
                .decision(request.getDecision())
                .notes(request.getNotes())
                .reviewedAt(LocalDateTime.now())
                .build();
    }

    public ApplicationReviewResponse toResponse(ApplicationReview review) {
        if (review == null) {
            return null;
        }
        return new ApplicationReviewResponse(
                review.getId(),
                review.getApplication() != null ? review.getApplication().getId() : null,
                review.getReviewer() != null ? review.getReviewer().getId() : null,
                review.getDecision(),
                review.getNotes(),
                review.getReviewedAt()
        );
    }
}
