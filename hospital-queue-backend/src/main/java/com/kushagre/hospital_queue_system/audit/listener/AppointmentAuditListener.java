package com.kushagre.hospital_queue_system.audit.listener;

import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.AuditLog;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import com.kushagre.hospital_queue_system.entity.enums.AuditEntityType;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.notification.event.AppointmentBookedEvent;
import com.kushagre.hospital_queue_system.notification.event.AppointmentCancelledEvent;
import com.kushagre.hospital_queue_system.notification.event.AppointmentStatusChangedEvent;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import com.kushagre.hospital_queue_system.service.AuditService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Propagation;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Slf4j
@Component
@RequiredArgsConstructor
public class AppointmentAuditListener {

    private final AuditService auditService;

    private final AppointmentRepository appointmentRepository;


    // ============================================================
    // APPOINTMENT BOOKED
    // ============================================================

    @Async("notificationExecutor")
    @TransactionalEventListener(
            phase = TransactionPhase.AFTER_COMMIT
    )
    @Transactional(
            propagation = Propagation.REQUIRES_NEW
    )
    public void handleBooked(
            AppointmentBookedEvent event
    ) {

        Appointment appointment =
                findAppointment(
                        event.getAppointment()
                                .getAppointmentNumber()
                );

        saveAudit(
                appointment,
                AuditAction.APPOINTMENT_BOOKED
        );
    }


    // ============================================================
    // APPOINTMENT CANCELLED
    // ============================================================

    @Async("notificationExecutor")
    @TransactionalEventListener(
            phase = TransactionPhase.AFTER_COMMIT
    )
    @Transactional(
            propagation = Propagation.REQUIRES_NEW
    )
    public void handleCancelled(
            AppointmentCancelledEvent event
    ) {

        Appointment appointment =
                findAppointment(
                        event.getAppointment()
                                .getAppointmentNumber()
                );

        saveAudit(
                appointment,
                AuditAction.APPOINTMENT_CANCELLED
        );
    }


    // ============================================================
    // APPOINTMENT STATUS CHANGED
    // ============================================================

    @Async("notificationExecutor")
    @TransactionalEventListener(
            phase = TransactionPhase.AFTER_COMMIT
    )
    @Transactional(
            propagation = Propagation.REQUIRES_NEW
    )
    public void handleStatusChanged(
            AppointmentStatusChangedEvent event
    ) {

        AuditAction action =
                mapStatusToAuditAction(
                        event.getNewStatus()
                );

        if (action == null) {

            log.warn(
                    "No audit action configured for appointment status {}.",
                    event.getNewStatus()
            );

            return;
        }

        Appointment appointment =
                findAppointment(
                        event.getAppointmentNumber()
                );

        saveAudit(
                appointment,
                action
        );
    }


    // ============================================================
    // FIND APPOINTMENT
    // ============================================================

    private Appointment findAppointment(
            String appointmentNumber
    ) {

        return appointmentRepository
                .findByAppointmentNumber(
                        appointmentNumber
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Appointment not found: "
                                        + appointmentNumber
                        )
                );
    }


    // ============================================================
    // MAP STATUS -> AUDIT ACTION
    // ============================================================

    private AuditAction mapStatusToAuditAction(
            AppointmentStatus status
    ) {

        if (status == null) {
            return null;
        }

        return switch (status) {

            case CHECKED_IN ->
                    AuditAction.APPOINTMENT_CHECKED_IN;

            case WAITING ->
                    AuditAction.APPOINTMENT_WAITING;

            case IN_CONSULTATION ->
                    AuditAction.APPOINTMENT_IN_CONSULTATION;

            case COMPLETED ->
                    AuditAction.APPOINTMENT_COMPLETED;

            case NO_SHOW ->
                    AuditAction.APPOINTMENT_NO_SHOW;

            default ->
                    null;
        };
    }


    // ============================================================
    // SAVE AUDIT
    // ============================================================

    private void saveAudit(
            Appointment appointment,
            AuditAction action
    ) {

        AuditLog auditLog =
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.APPOINTMENT.name()
                        )
                        .entityId(
                                appointment
                                        .getAppointmentNumber()
                        )
                        .action(action)
                        .build();

        auditService.save(
                auditLog
        );

        log.info(
                "Audit recorded. action={}, appointment={}",
                action,
                appointment.getAppointmentNumber()
        );
    }
}