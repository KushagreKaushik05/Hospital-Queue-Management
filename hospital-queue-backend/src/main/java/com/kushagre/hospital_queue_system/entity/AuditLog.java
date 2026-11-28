package com.kushagre.hospital_queue_system.entity;

import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "audit_logs")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AuditLog {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @Column(nullable = false)
    private String entityType;


    @Column(nullable = false)
    private String entityId;


    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private AuditAction action;


    @Column(length = 1000)
    private String oldValue;


    @Column(length = 1000)
    private String newValue;


    @Column(nullable = false)
    private LocalDateTime createdAt;


    @PrePersist
    protected void onCreate() {

        if (createdAt == null) {
            createdAt = LocalDateTime.now();
        }
    }
}