package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.entity.AuditLog;
import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import com.kushagre.hospital_queue_system.service.AuditService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/audit-logs")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AuditLogController {

    private final AuditService auditService;


    // ============================================================
    // GET ALL AUDIT LOGS
    // ============================================================

    @GetMapping
    public ResponseEntity<List<AuditLog>> getAllAuditLogs() {

        return ResponseEntity.ok(
                auditService.getAllAuditLogs()
        );
    }


    // ============================================================
    // GET AUDIT LOGS BY ACTION
    // ============================================================

    @GetMapping("/action")
    public ResponseEntity<List<AuditLog>> getAuditLogsByAction(
            @RequestParam AuditAction action
    ) {

        return ResponseEntity.ok(
                auditService.getAuditLogsByAction(
                        action
                )
        );
    }
}