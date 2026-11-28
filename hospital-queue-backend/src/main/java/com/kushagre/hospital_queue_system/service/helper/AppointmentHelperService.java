package com.kushagre.hospital_queue_system.service.helper;

import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.exception.InactiveAccountException;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.notification.event.AppointmentStatusChangedEvent;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import com.kushagre.hospital_queue_system.service.workflow.AppointmentStateMachine;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Service
@RequiredArgsConstructor
public class AppointmentHelperService {

    private final AppointmentRepository appointmentRepository;

    private final AppointmentStateMachine appointmentStateMachine;

    private final ApplicationEventPublisher eventPublisher;


    // ============================================================
    // APPOINTMENT LOOKUP
    // ============================================================

    public Appointment getAppointmentOrThrow(
            String appointmentNumber
    ) {

        return appointmentRepository
                .findByAppointmentNumber(
                        appointmentNumber
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Appointment not found with number: "
                                        + appointmentNumber
                        )
                );
    }


    // ============================================================
    // PATIENT ACCOUNT VALIDATION
    // ============================================================

    public void validatePatientAccount(
            Patient patient
    ) {

        if (
                patient == null
                        || patient.getUser() == null
        ) {

            throw new ResourceNotFoundException(
                    "Patient account not found."
            );
        }

        if (
                patient.getUser().getAccountStatus()
                        != AccountStatus.ACTIVE
        ) {

            throw new InactiveAccountException(
                    "Patient account is inactive."
            );
        }
    }


    // ============================================================
    // DOCTOR ACCOUNT VALIDATION
    // ============================================================

    public void validateDoctorAccount(
            Doctor doctor
    ) {

        if (
                doctor == null
                        || doctor.getUser() == null
        ) {

            throw new ResourceNotFoundException(
                    "Doctor account not found."
            );
        }

        if (
                doctor.getUser().getAccountStatus()
                        != AccountStatus.ACTIVE
        ) {

            throw new InactiveAccountException(
                    "Doctor account is inactive."
            );
        }
    }


    // ============================================================
    // APPOINTMENT DATE/TIME VALIDATION
    // ============================================================

    public void validateAppointmentDateTime(
            LocalDate appointmentDate,
            LocalTime appointmentTime
    ) {

        if (appointmentDate == null) {

            throw new IllegalArgumentException(
                    "Appointment date is required."
            );
        }

        if (appointmentTime == null) {

            throw new IllegalArgumentException(
                    "Appointment time is required."
            );
        }

        LocalDateTime appointmentDateTime =
                LocalDateTime.of(
                        appointmentDate,
                        appointmentTime
                );

        if (!appointmentDateTime.isAfter(
                LocalDateTime.now()
        )) {

            throw new IllegalArgumentException(
                    "Appointment date and time must be in the future."
            );
        }
    }


    // ============================================================
    // PATIENT OWNERSHIP
    // ============================================================

    public void validatePatientOwnership(
            Appointment appointment,
            User currentUser
    ) {

        if (
                appointment == null
                        || appointment.getPatient() == null
                        || appointment.getPatient().getUser() == null
                        || currentUser == null
        ) {

            throw new AccessDeniedException(
                    "You are not authorized to access this appointment."
            );
        }

        if (
                !appointment.getPatient()
                        .getUser()
                        .getId()
                        .equals(currentUser.getId())
        ) {

            throw new AccessDeniedException(
                    "You are not authorized to access this appointment."
            );
        }
    }


    // ============================================================
    // DOCTOR OWNERSHIP
    // ============================================================

    public void validateDoctorOwnership(
            Appointment appointment,
            User currentUser
    ) {

        if (
                appointment == null
                        || appointment.getDoctor() == null
                        || appointment.getDoctor().getUser() == null
                        || currentUser == null
        ) {

            throw new AccessDeniedException(
                    "You are not assigned to this appointment."
            );
        }

        if (
                !appointment.getDoctor()
                        .getUser()
                        .getId()
                        .equals(currentUser.getId())
        ) {

            throw new AccessDeniedException(
                    "You are not assigned to this appointment."
            );
        }
    }


    // ============================================================
    // CHANGE APPOINTMENT STATUS
    // ============================================================



    public Appointment changeStatus(
            Appointment appointment,
            AppointmentStatus newStatus
    ) {

        if (appointment == null) {

            throw new IllegalArgumentException(
                    "Appointment cannot be null."
            );
        }

        if (newStatus == null) {

            throw new IllegalArgumentException(
                    "New appointment status cannot be null."
            );
        }

        /*
         * Capture previous state before changing it.
         */
        AppointmentStatus previousStatus =
                appointment.getStatus();

        /*
         * State machine remains the single source of truth.
         */
        appointmentStateMachine.validateTransition(
                previousStatus,
                newStatus
        );

        /*
         * Update timestamp.
         */
        appointment.setStatusUpdatedAt(
                LocalDateTime.now()
        );

        /*
         * Update status.
         */
        appointment.setStatus(
                newStatus
        );

        /*
         * Persist appointment.
         */
        Appointment savedAppointment =
                appointmentRepository.save(
                        appointment
                );

        /*
         * Publish status-change event.
         *
         * This is intentionally AppointmentStatusChangedEvent.
         *
         * AppointmentBookedEvent must only be published
         * when an appointment is actually booked.
         */
        eventPublisher.publishEvent(
                new AppointmentStatusChangedEvent(
                        this,
                        savedAppointment.getAppointmentNumber(),
                        previousStatus,
                        newStatus
                )
        );

        return savedAppointment;
    }
}