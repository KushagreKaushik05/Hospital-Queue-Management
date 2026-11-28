package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.dto.appointments.BookAppointmentRequest;
import com.kushagre.hospital_queue_system.dto.appointments.CancelAppointmentRequest;
import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.entity.enums.CancelledBy;
import com.kushagre.hospital_queue_system.exception.DoctorUnavailableException;
import com.kushagre.hospital_queue_system.mapper.AppointmentMapper;
import com.kushagre.hospital_queue_system.notification.event.AppointmentBookedEvent;
import com.kushagre.hospital_queue_system.notification.event.AppointmentCancelledEvent;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import com.kushagre.hospital_queue_system.service.CurrentUserService;
import com.kushagre.hospital_queue_system.service.PatientAppointmentService;
import com.kushagre.hospital_queue_system.service.SlotService;
import com.kushagre.hospital_queue_system.service.generator.AppointmentNumberGenerator;
import com.kushagre.hospital_queue_system.service.helper.AppointmentHelperService;
import com.kushagre.hospital_queue_system.service.helper.DoctorHelperService;
import com.kushagre.hospital_queue_system.service.helper.PatientHelperService;
import com.kushagre.hospital_queue_system.service.query.AppointmentQueryService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Slf4j
@Service
@RequiredArgsConstructor
@Transactional
public class PatientAppointmentServiceImpl
        implements PatientAppointmentService {

    private final AppointmentRepository appointmentRepository;

    private final AppointmentMapper appointmentMapper;

    private final CurrentUserService currentUserService;

    private final AppointmentHelperService helperService;

    private final PatientHelperService patientHelperService;

    private final DoctorHelperService doctorHelperService;

    private final AppointmentNumberGenerator appointmentNumberGenerator;

    private final AppointmentQueryService appointmentQueryService;

    private final SlotService slotService;

    private final ApplicationEventPublisher eventPublisher;


    // ============================================================
    // BOOK APPOINTMENT
    // ============================================================

    @Override
    public AppointmentResponse bookAppointment(
            BookAppointmentRequest request
    ) {

        User currentUser =
                currentUserService.getCurrentUser();

        Patient patient =
                patientHelperService.getPatientOrThrow(
                        currentUser
                );

        helperService.validatePatientAccount(
                patient
        );

        Doctor doctor =
                doctorHelperService.getDoctorOrThrow(
                        request.getDoctorId()
                );

        helperService.validateDoctorAccount(
                doctor
        );

        helperService.validateAppointmentDateTime(
                request.getAppointmentDate(),
                request.getAppointmentTime()
        );

        boolean available =
                slotService.isSlotAvailable(
                        doctor.getId(),
                        request.getAppointmentDate(),
                        request.getAppointmentTime()
                );

        if (!available) {

            throw new DoctorUnavailableException(
                    "Selected slot is unavailable."
            );
        }

        Appointment appointment =
                appointmentMapper.toEntity(
                        request,
                        doctor,
                        patient,
                        appointmentNumberGenerator.generate()
                );

        Appointment savedAppointment =
                appointmentRepository.save(
                        appointment
                );

        log.info(
                "Appointment {} booked successfully by patient {} with doctor {}.",
                savedAppointment.getAppointmentNumber(),
                patient.getUser().getEmail(),
                doctor.getUser().getEmail()
        );

        eventPublisher.publishEvent(
                new AppointmentBookedEvent(
                        this,
                        savedAppointment,
                        currentUser.getEmail(),
                        currentUser.getRole().name()
                )
        );

        log.info(
                "AppointmentBookedEvent published for appointment {}.",
                savedAppointment.getAppointmentNumber()
        );

        return appointmentMapper.toResponse(
                savedAppointment
        );
    }


    // ============================================================
    // GET MY APPOINTMENTS
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getMyAppointments() {

        Patient patient =
                patientHelperService.getPatientOrThrow(
                        currentUserService.getCurrentUser()
                );

        return appointmentQueryService
                .getPatientAppointments(
                        patient
                );
    }


    // ============================================================
    // GET SINGLE APPOINTMENT
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public AppointmentResponse getAppointment(
            String appointmentNumber
    ) {

        User currentUser =
                currentUserService.getCurrentUser();

        Appointment appointment =
                helperService.getAppointmentOrThrow(
                        appointmentNumber
                );

        helperService.validatePatientOwnership(
                appointment,
                currentUser
        );

        return appointmentMapper.toResponse(
                appointment
        );
    }


    // ============================================================
    // CANCEL APPOINTMENT
    // ============================================================

    @Override
    public AppointmentResponse cancelAppointment(
            String appointmentNumber,
            CancelAppointmentRequest request
    ) {

        User currentUser =
                currentUserService.getCurrentUser();

        Appointment appointment =
                helperService.getAppointmentOrThrow(
                        appointmentNumber
                );

        helperService.validatePatientOwnership(
                appointment,
                currentUser
        );

        appointment.setCancellationReason(
                request.getCancellationReason()
        );

        appointment.setCancelledBy(
                CancelledBy.PATIENT
        );

        Appointment updated =
                helperService.changeStatus(
                        appointment,
                        AppointmentStatus.CANCELLED
                );

        log.info(
                "Appointment {} cancelled by patient {}.",
                updated.getAppointmentNumber(),
                currentUser.getEmail()
        );

        /*
         * ========================================================
         * APPOINTMENT CANCELLED EVENT
         * ========================================================
         *
         * This was previously incorrectly publishing:
         *
         * AppointmentBookedEvent
         *
         * and referencing:
         *
         * savedAppointment
         *
         * which does not exist in this method.
         */
        eventPublisher.publishEvent(
                new AppointmentCancelledEvent(
                        this,
                        updated,
                        currentUser.getEmail(),
                        currentUser.getRole().name()
                )
        );

        log.info(
                "AppointmentCancelledEvent published for appointment {}.",
                updated.getAppointmentNumber()
        );

        return appointmentMapper.toResponse(
                updated
        );
    }


    // ============================================================
    // GET MY APPOINTMENTS BY STATUS
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public List<AppointmentResponse> getMyAppointmentsByStatus(
            AppointmentStatus status
    ) {

        Patient patient =
                patientHelperService.getPatientOrThrow(
                        currentUserService.getCurrentUser()
                );

        return appointmentQueryService
                .getPatientAppointmentsByStatus(
                        patient,
                        status
                );
    }
}