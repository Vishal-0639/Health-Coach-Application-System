package com.example.healthcoachapplicationsystem.repository;

import com.example.healthcoachapplicationsystem.model.ApplicationReview;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ApplicationReviewRepository extends JpaRepository<ApplicationReview, Long> {
    List<ApplicationReview> findByApplicationId(Long applicationId);
    List<ApplicationReview> findByReviewerId(Long reviewerId);
}
