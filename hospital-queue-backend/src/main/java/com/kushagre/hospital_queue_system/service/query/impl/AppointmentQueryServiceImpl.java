package com.kushagre.hospital_queue_system.service.query.impl;

import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.mapper.AppointmentMapper;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import com.kushagre.hospital_queue_system.service.query.AppointmentQueryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AppointmentQueryServiceImpl
        implements AppointmentQueryService {

    private final AppointmentRepository appointmentRepository;
    private final AppointmentMapper appointmentMapper;

    @Override
    public List<AppointmentResponse> getPatientAppointments(
            Patient patient
    ) {

        return appointmentRepository
                .findByPatientOrderByAppointmentDateDescAppointmentTimeDesc(
                        patient
                )
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    @Override
    public List<AppointmentResponse> getPatientAppointmentsByStatus(
            Patient patient,
            AppointmentStatus status
    ) {

        return appointmentRepository
                .findByPatientAndStatusOrderByAppointmentDateDescAppointmentTimeDesc(
                        patient,
                        status
                )
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    @Override
    public AppointmentResponse getAppointment(
            String appointmentNumber
    ) {

        Appointment appointment =
                appointmentRepository
                        .findByAppointmentNumber(
                                appointmentNumber
                        )
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Appointment not found."
                                )
                        );

        return appointmentMapper.toResponse(
                appointment
        );
    }

    @Override
    public List<AppointmentResponse> getDoctorAppointments(
            Doctor doctor,
            LocalDate date
    ) {

        return appointmentRepository
                .findByDoctorAndAppointmentDateOrderByAppointmentTimeAsc(
                        doctor,
                        date
                )
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    @Override
    public List<AppointmentResponse> getDoctorAppointmentsByStatus(
            Doctor doctor,
            AppointmentStatus status
    ) {

        return appointmentRepository
                .findByDoctorAndStatusOrderByAppointmentDateAscAppointmentTimeAsc(
                        doctor,
                        status
                )
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    @Override
    public List<AppointmentResponse> getTodayAppointments() {

        return appointmentRepository
                .findByAppointmentDateOrderByAppointmentTimeAsc(
                        LocalDate.now()
                )
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    @Override
    public List<AppointmentResponse> getWaitingAppointments() {

        return appointmentRepository
                .findByAppointmentDateAndStatusOrderByAppointmentTimeAsc(
                        LocalDate.now(),
                        AppointmentStatus.WAITING
                )
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }

    @Override
    public List<AppointmentResponse> getAppointmentsByStatus(
            AppointmentStatus status
    ) {

        return appointmentRepository
                .findByStatusOrderByAppointmentDateAscAppointmentTimeAsc(
                        status
                )
                .stream()
                .map(appointmentMapper::toResponse)
                .toList();
    }
}