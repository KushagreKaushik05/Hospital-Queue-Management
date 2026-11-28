package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.dto.appointments.BookAppointmentRequest;
import com.kushagre.hospital_queue_system.dto.appointments.CancelAppointmentRequest;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;

import java.util.List;

public interface PatientAppointmentService {

    AppointmentResponse bookAppointment(
            BookAppointmentRequest request
    );

    AppointmentResponse cancelAppointment(
            String appointmentNumber,
            CancelAppointmentRequest request
    );

    List<AppointmentResponse> getMyAppointments();

    AppointmentResponse getAppointment(
            String appointmentNumber
    );

    List<AppointmentResponse> getMyAppointmentsByStatus(
            AppointmentStatus status
    );
}