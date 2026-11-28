package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.dto.appointments.CancelAppointmentRequest;
import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.entity.enums.CancelledBy;
import com.kushagre.hospital_queue_system.mapper.AppointmentMapper;
import com.kushagre.hospital_queue_system.notification.event.AppointmentCancelledEvent;
import com.kushagre.hospital_queue_system.notification.event.AppointmentStatusChangedEvent;
import com.kushagre.hospital_queue_system.service.QueueService;
import com.kushagre.hospital_queue_system.service.ReceptionAppointmentService;
import com.kushagre.hospital_queue_system.service.helper.AppointmentHelperService;
import com.kushagre.hospital_queue_system.service.query.AppointmentQueryService;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ReceptionAppointmentServiceImpl
        implements ReceptionAppointmentService {

    private final AppointmentHelperService helperService;

    private final AppointmentMapper appointmentMapper;

    private final AppointmentQueryService appointmentQueryService;

    private final QueueService queueService;

    private final ApplicationEventPublisher eventPublisher;


    // ============================================================
    // CANCEL APPOINTMENT
    // ============================================================

    @Override
    public AppointmentResponse cancelAppointment(
            String appointmentNumber,
            CancelAppointmentRequest request
    ) {

        Appointment appointment =
                helperService.getAppointmentOrThrow(
                        appointmentNumber
                );

        appointment.setCancellationReason(
                request.getCancellationReason()
        );

        appointment.setCancelledBy(
                CancelledBy.RECEPTIONIST
        );

        Appointment updated =
                helperService.changeStatus(
                        appointment,
                        AppointmentStatus.CANCELLED
                );

        /*
         * Publish dedicated cancellation event.
         *
         * This is required because cancellation has its own
         * email template and listener.
         */
        eventPublisher.publishEvent(
                new AppointmentCancelledEvent(
                        this,
                        updated,
                        "RECEPTIONIST",
                        "RECEPTIONIST"
                )
        );

        queueService.advanceQueue(
                updated.getDoctor().getId(),
                updated.getAppointmentDate()
        );

        return appointmentMapper.toResponse(
                updated
        );
    }


    // ============================================================
    // CHECK IN
    // ============================================================

    @Override
    public AppointmentResponse checkInAppointment(
            String appointmentNumber
    ) {

        Appointment appointment =
                helperService.getAppointmentOrThrow(
                        appointmentNumber
                );

        Appointment updated =
                helperService.changeStatus(
                        appointment,
                        AppointmentStatus.CHECKED_IN
                );

        queueService.advanceQueue(
                updated.getDoctor().getId(),
                updated.getAppointmentDate()
        );

        return appointmentMapper.toResponse(
                updated
        );
    }


    // ============================================================
    // MOVE TO WAITING
    // ============================================================

    @Override
    public AppointmentResponse moveToWaiting(
            String appointmentNumber
    ) {

        Appointment appointment =
                helperService.getAppointmentOrThrow(
                        appointmentNumber
                );

        Appointment updated =
                helperService.changeStatus(
                        appointment,
                        AppointmentStatus.WAITING
                );

        queueService.advanceQueue(
                updated.getDoctor().getId(),
                updated.getAppointmentDate()
        );

        return appointmentMapper.toResponse(
                updated
        );
    }


    // ============================================================
    // NO SHOW
    // ============================================================

    @Override
    public AppointmentResponse markNoShow(
            String appointmentNumber
    ) {

        Appointment appointment =
                helperService.getAppointmentOrThrow(
                        appointmentNumber
                );

        Appointment updated =
                helperService.changeStatus(
                        appointment,
                        AppointmentStatus.NO_SHOW
                );

        queueService.advanceQueue(
                updated.getDoctor().getId(),
                updated.getAppointmentDate()
        );

        return appointmentMapper.toResponse(
                updated
        );
    }


    // ============================================================
    // TODAY'S APPOINTMENTS
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getTodayAppointments() {

        return appointmentQueryService
                .getTodayAppointments();
    }


    // ============================================================
    // WAITING APPOINTMENTS
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getWaitingAppointments() {

        return appointmentQueryService
                .getWaitingAppointments();
    }


    // ============================================================
    // APPOINTMENTS BY STATUS
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getAppointmentsByStatus(
            AppointmentStatus status
    ) {

        return appointmentQueryService
                .getAppointmentsByStatus(
                        status
                );
    }
}