package com.kushagre.hospital_queue_system.mapper;

import com.kushagre.hospital_queue_system.dto.audit.AuditLogResponse;
import com.kushagre.hospital_queue_system.entity.AuditLog;
import com.kushagre.hospital_queue_system.entity.enums.AuditEntityType;
import org.springframework.stereotype.Component;

@Component
public class AuditLogMapper {

    public AuditLogResponse toResponse(
            AuditLog auditLog
    ) {

        if (auditLog == null) {
            return null;
        }

        return AuditLogResponse.builder()

                .id(
                        auditLog.getId()
                )

                .entityType(
                        AuditEntityType.valueOf(
                                auditLog.getEntityType()
                        )
                )

                .entityId(
                        auditLog.getEntityId()
                )

                .action(
                        auditLog.getAction()
                )

                .createdAt(
                        auditLog.getCreatedAt()
                )

                .build();
    }
}