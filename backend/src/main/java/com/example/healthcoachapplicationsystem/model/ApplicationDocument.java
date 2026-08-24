package com.example.healthcoachapplicationsystem.model;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "application_documents")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ApplicationDocument {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "applicationId", nullable = false)
    @JsonIgnoreProperties({"documents", "reviews", "notifications"})
    @ToString.Exclude
    private Application application;

    @Column(nullable = false)
    private String documentName;

    @Column(nullable = false)
    private String fileUrl;
}
