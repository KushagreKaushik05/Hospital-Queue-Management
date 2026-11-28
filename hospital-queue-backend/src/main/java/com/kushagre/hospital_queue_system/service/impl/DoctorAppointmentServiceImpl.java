package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.dto.appointments.CompleteAppointmentRequest;
import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.mapper.AppointmentMapper;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import com.kushagre.hospital_queue_system.service.CurrentUserService;
import com.kushagre.hospital_queue_system.service.DoctorAppointmentService;
import com.kushagre.hospital_queue_system.service.QueueService;
import com.kushagre.hospital_queue_system.service.helper.AppointmentHelperService;
import com.kushagre.hospital_queue_system.service.query.AppointmentQueryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class DoctorAppointmentServiceImpl
        implements DoctorAppointmentService {

    private final AppointmentMapper appointmentMapper;

    private final CurrentUserService currentUserService;

    private final AppointmentHelperService helperService;

    private final AppointmentQueryService appointmentQueryService;

    private final AppointmentRepository appointmentRepository;

    private final QueueService queueService;


    // ============================================================
    // START CONSULTATION
    // ============================================================

    @Override
    public AppointmentResponse startConsultation(
            String appointmentNumber
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        Appointment appointment =
                helperService.getAppointmentOrThrow(
                        appointmentNumber
                );

        helperService.validateDoctorOwnership(
                appointment,
                doctor.getUser()
        );

        validateTodayAppointment(
                appointment
        );

        if (
                appointment.getStatus()
                        != AppointmentStatus.WAITING
        ) {

            throw new IllegalStateException(
                    "Only an appointment in WAITING status "
                            + "can be started."
            );
        }

        Appointment updated =
                helperService.changeStatus(
                        appointment,
                        AppointmentStatus.IN_CONSULTATION
                );

        return appointmentMapper.toResponse(
                updated
        );
    }


    // ============================================================
    // GET DOCTOR APPOINTMENTS
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getDoctorAppointments(
            LocalDate appointmentDate
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        if (appointmentDate == null) {
            appointmentDate = LocalDate.now();
        }

        return appointmentQueryService.getDoctorAppointments(
                doctor,
                appointmentDate
        );
    }


    // ============================================================
    // COMPLETE APPOINTMENT
    // ============================================================

    @Override
    public AppointmentResponse completeAppointment(
            String appointmentNumber,
            CompleteAppointmentRequest request
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        Appointment appointment =
                helperService.getAppointmentOrThrow(
                        appointmentNumber
                );

        helperService.validateDoctorOwnership(
                appointment,
                doctor.getUser()
        );

        validateTodayAppointment(
                appointment
        );

        if (
                appointment.getStatus()
                        != AppointmentStatus.IN_CONSULTATION
        ) {

            throw new IllegalStateException(
                    "Only an appointment currently in consultation "
                            + "can be completed."
            );
        }

        appointment.setDoctorNotes(
                request.getDoctorNotes()
        );

        Appointment updated =
                helperService.changeStatus(
                        appointment,
                        AppointmentStatus.COMPLETED
                );

        queueService.advanceQueue(
                doctor.getId(),
                appointment.getAppointmentDate()
        );

        return appointmentMapper.toResponse(
                updated
        );
    }


    // ============================================================
    // GET BY STATUS
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getDoctorAppointmentsByStatus(
            AppointmentStatus status
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        return appointmentQueryService
                .getDoctorAppointmentsByStatus(
                        doctor,
                        status
                );
    }


    // ============================================================
    // GET ALL
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getAllAppointments() {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        return appointmentRepository
                .findByDoctorOrderByAppointmentDateAscAppointmentTimeAsc(
                        doctor
                )
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }


    // ============================================================
    // VALIDATE TODAY
    // ============================================================

    private void validateTodayAppointment(
            Appointment appointment
    ) {

        LocalDate today =
                LocalDate.now();

        if (appointment.getAppointmentDate() == null) {

            throw new IllegalStateException(
                    "Appointment date is missing."
            );
        }

        if (!appointment.getAppointmentDate().isEqual(today)) {

            throw new IllegalStateException(
                    "Only today's appointments can be updated."
            );
        }
    }
}