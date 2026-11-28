package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.entity.AuditLog;
import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import com.kushagre.hospital_queue_system.repository.AuditLogRepository;
import com.kushagre.hospital_queue_system.service.AuditService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class AuditServiceImpl implements AuditService {

    private final AuditLogRepository auditLogRepository;

    @Override
    public void save(
            AuditLog auditLog
    ) {

        auditLogRepository.save(auditLog);
    }

    @Override
    public void log(
            AuditAction action,
            String entityType,
            String entityId,
            String oldValue,
            String newValue
    ) {

        AuditLog auditLog =
                AuditLog.builder()
                        .action(action)
                        .entityType(entityType)
                        .entityId(entityId)
                        .oldValue(oldValue)
                        .newValue(newValue)
                        .build();

        auditLogRepository.save(auditLog);
    }

    @Override
    @Transactional(readOnly = true)
    public List<AuditLog> getAllAuditLogs() {

        return auditLogRepository.findAll();
    }

    @Override
    @Transactional(readOnly = true)
    public List<AuditLog> getAuditLogsByAction(
            AuditAction action
    ) {

        return auditLogRepository
                .findByAction(action);
    }
}