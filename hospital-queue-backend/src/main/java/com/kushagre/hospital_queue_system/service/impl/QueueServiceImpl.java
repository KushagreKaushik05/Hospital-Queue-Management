package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.appointments.QueueResponse;
import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.mapper.QueueMapper;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import com.kushagre.hospital_queue_system.repository.DoctorRepository;
import com.kushagre.hospital_queue_system.repository.PatientRepository;
import com.kushagre.hospital_queue_system.service.CurrentUserService;
import com.kushagre.hospital_queue_system.service.QueueManagementService;
import com.kushagre.hospital_queue_system.service.QueueService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class QueueServiceImpl
        implements QueueService {

    private final AppointmentRepository appointmentRepository;

    private final DoctorRepository doctorRepository;

    private final PatientRepository patientRepository;

    private final CurrentUserService currentUserService;

    private final QueueMapper queueMapper;

    private final QueueManagementService queueManagementService;


    // ============================================================
    // GET DOCTOR QUEUE
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public List<QueueResponse> getDoctorQueue(
            LocalDate appointmentDate
    ) {

        if (appointmentDate == null) {
            appointmentDate = LocalDate.now();
        }

        User currentUser =
                currentUserService.getCurrentUser();

        Doctor doctor =
                getDoctorOrThrow(currentUser);

        List<Appointment> appointments =
                appointmentRepository
                        .findByDoctorAndAppointmentDateAndStatusInOrderByAppointmentTimeAsc(
                                doctor,
                                appointmentDate,
                                getQueueStatuses()
                        );

        return buildQueue(
                appointments
        );
    }


    // ============================================================
    // GET MY QUEUE POSITION
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public QueueResponse getMyQueuePosition() {

        User currentUser =
                currentUserService.getCurrentUser();

        Patient patient =
                getPatientOrThrow(currentUser);

        Appointment appointment =
                appointmentRepository
                        .findByPatientAndStatusInOrderByAppointmentDateDescAppointmentTimeDesc(
                                patient,
                                getQueueStatuses()
                        )
                        .stream()
                        .findFirst()
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "You are not currently in the queue."
                                )
                        );

        List<Appointment> queueAppointments =
                appointmentRepository
                        .findByDoctorAndAppointmentDateAndStatusInOrderByAppointmentTimeAsc(
                                appointment.getDoctor(),
                                appointment.getAppointmentDate(),
                                getQueueStatuses()
                        );

        return buildQueue(
                queueAppointments
        )
                .stream()
                .filter(response ->
                        response.getAppointmentNumber()
                                .equals(
                                        appointment.getAppointmentNumber()
                                )
                )
                .findFirst()
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Queue position could not be determined."
                        )
                );
    }


    // ============================================================
    // ADVANCE QUEUE
    // ============================================================

    @Override
    public void advanceQueue(
            Long doctorId,
            LocalDate appointmentDate
    ) {

        if (doctorId == null) {
            throw new IllegalArgumentException(
                    "Doctor ID cannot be null."
            );
        }

        if (appointmentDate == null) {
            appointmentDate = LocalDate.now();
        }

        Doctor doctor =
                doctorRepository
                        .findById(doctorId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Doctor not found with ID: "
                                                + doctorId
                                )
                        );

        /*
         * QueueManagementService owns all queue business rules.
         */
        queueManagementService.advanceQueue(
                doctor,
                appointmentDate
        );
    }


    // ============================================================
    // QUEUE STATUSES
    // ============================================================

    private List<AppointmentStatus> getQueueStatuses() {

        return List.of(
                AppointmentStatus.CHECKED_IN,
                AppointmentStatus.WAITING
        );
    }


    // ============================================================
    // BUILD QUEUE
    // ============================================================

    private List<QueueResponse> buildQueue(
            List<Appointment> appointments
    ) {

        List<QueueResponse> queue =
                new ArrayList<>();

        for (
                int index = 0;
                index < appointments.size();
                index++
        ) {

            Appointment appointment =
                    appointments.get(index);

            /*
             * queuePosition:
             *
             * index 0 → position 1
             * index 1 → position 2
             * index 2 → position 3
             */
            QueueResponse response =
                    queueMapper.toResponse(
                            appointment,
                            index + 1,
                            calculateEstimatedWaitingTime(index)
                    );

            queue.add(response);
        }

        return queue;
    }


    // ============================================================
    // ESTIMATED WAITING TIME
    // ============================================================

    private long calculateEstimatedWaitingTime(
            int queueIndex
    ) {

        /*
         * Queue position 1:
         * 0 minutes
         *
         * Queue position 2:
         * 15 minutes if consultation is 15 minutes
         *
         * Queue position 3:
         * 30 minutes
         *
         * The frontend can display queuePosition directly.
         */
        final long CONSULTATION_DURATION_MINUTES = 15L;

        return queueIndex
                * CONSULTATION_DURATION_MINUTES;
    }


    // ============================================================
    // DOCTOR
    // ============================================================

    private Doctor getDoctorOrThrow(
            User user
    ) {

        return doctorRepository
                .findByUser(user)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Doctor profile not found."
                        )
                );
    }


    // ============================================================
    // PATIENT
    // ============================================================

    private Patient getPatientOrThrow(
            User user
    ) {

        return patientRepository
                .findByUser(user)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Patient profile not found."
                        )
                );
    }
}