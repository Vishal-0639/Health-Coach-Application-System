package com.example.healthcoachapplicationsystem.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "userId", nullable = false)
    @JsonIgnoreProperties({"applications", "reviews", "notifications"})
    @ToString.Exclude
    private Users user;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "applicationId", nullable = true)
    @JsonIgnoreProperties({"documents", "reviews", "notifications"})
    @ToString.Exclude
    private Application application;

    @Column(nullable = false)
    private String message;

    @Column(nullable = false)
    private Boolean isRead;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;
}
