package com.kushagre.hospital_queue_system.dto.audit;

import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import com.kushagre.hospital_queue_system.entity.enums.AuditEntityType;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

@Data
@Builder
public class AuditLogResponse {

    private Long id;

    private AuditEntityType entityType;

    private String entityId;

    private AuditAction action;

    private String performedBy;

    private String performedByRole;

    private String description;

    private LocalDateTime createdAt;
}