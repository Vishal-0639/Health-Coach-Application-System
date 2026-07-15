package com.example.healthcoachapplicationsystem.model;

import com.example.healthcoachapplicationsystem.enums.ReviewDecision;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "application_reviews")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicationReview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "applicationId", nullable = false)
    @JsonIgnoreProperties({"documents", "reviews", "notifications"})
    @ToString.Exclude
    private Application application;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "reviewerId", nullable = false)
    @JsonIgnoreProperties({"applications", "reviews", "notifications"})
    @ToString.Exclude
    private Users reviewer;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ReviewDecision decision;

    @Column(nullable = false)
    private String notes;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime reviewedAt;
}
