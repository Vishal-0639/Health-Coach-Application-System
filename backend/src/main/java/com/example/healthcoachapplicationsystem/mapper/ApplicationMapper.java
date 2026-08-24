package com.example.healthcoachapplicationsystem.mapper;

import com.example.healthcoachapplicationsystem.dto.ApplicationRequest;
import com.example.healthcoachapplicationsystem.dto.ApplicationResponse;
import com.example.healthcoachapplicationsystem.model.Application;
import org.springframework.stereotype.Component;
import java.time.LocalDateTime;

@Component
public class ApplicationMapper {

    public Application toEntity(ApplicationRequest request) {
        if (request == null) {
            return null;
        }
        Application application = new Application();
        application.setExperienceYears(request.getExperienceYears());
        application.setApplicationCycle(request.getApplicationCycle());
        application.setSubmissionDate(LocalDateTime.now());
        return application;
    }

    public ApplicationResponse toResponse(Application application) {
        if (application == null) {
            return null;
        }
        return ApplicationResponse.builder()
                .id(application.getId())
                .experienceYears(application.getExperienceYears())
                .applicationCycle(application.getApplicationCycle())
                .status(application.getStatus())
                .submissionDate(application.getSubmissionDate())
                .applicantId(application.getApplicant() != null ? application.getApplicant().getId() : null)
                .build();
    }
}
