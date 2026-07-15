package com.example.healthcoachapplicationsystem.controller;

import com.example.healthcoachapplicationsystem.dto.ApplicationReviewRequest;
import com.example.healthcoachapplicationsystem.dto.ApplicationReviewResponse;
import com.example.healthcoachapplicationsystem.service.ApplicationReviewService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/reviews")
public class ApplicationReviewController {

    @Autowired
    private ApplicationReviewService reviewService;

    @GetMapping("/application/{applicationId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'REVIEWER', 'APPLICANT')")
    public ResponseEntity<List<ApplicationReviewResponse>> getReviewsByApplicationId(@PathVariable Long applicationId) {
        return ResponseEntity.ok(reviewService.getReviewsByApplicationId(applicationId));
    }

    @PostMapping("/application/{applicationId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'REVIEWER')")
    public ResponseEntity<ApplicationReviewResponse> addReview(@PathVariable Long applicationId, @RequestBody ApplicationReviewRequest review) {
        return ResponseEntity.ok(reviewService.addReview(applicationId, review));
    }
}
