package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.dto.appointments.CompleteAppointmentRequest;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;

import java.time.LocalDate;
import java.util.List;

public interface DoctorAppointmentService {

    AppointmentResponse startConsultation(
            String appointmentNumber
    );

    AppointmentResponse completeAppointment(
            String appointmentNumber,
            CompleteAppointmentRequest request
    );

    List<AppointmentResponse> getDoctorAppointments(
            LocalDate appointmentDate
    );

    List<AppointmentResponse> getDoctorAppointmentsByStatus(
            AppointmentStatus status
    );

    List<AppointmentResponse> getAllAppointments();
}