package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.entity.AuditLog;
import com.kushagre.hospital_queue_system.entity.enums.AuditAction;

import java.util.List;

public interface AuditService {

    void save(AuditLog auditLog);

    void log(
            AuditAction action,
            String entityType,
            String entityId,
            String oldValue,
            String newValue
    );

    List<AuditLog> getAllAuditLogs();

    List<AuditLog> getAuditLogsByAction(
            AuditAction action
    );
}