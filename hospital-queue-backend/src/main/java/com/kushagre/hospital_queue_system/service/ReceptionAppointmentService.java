package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.dto.appointments.CancelAppointmentRequest;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;

import java.util.List;

public interface ReceptionAppointmentService {

    AppointmentResponse checkInAppointment(
            String appointmentNumber
    );

    AppointmentResponse moveToWaiting(
            String appointmentNumber
    );

    AppointmentResponse markNoShow(
            String appointmentNumber
    );

    AppointmentResponse cancelAppointment(
            String appointmentNumber,
            CancelAppointmentRequest request
    );

    List<AppointmentResponse> getTodayAppointments();

    List<AppointmentResponse> getWaitingAppointments();

    List<AppointmentResponse> getAppointmentsByStatus(
            AppointmentStatus status
    );
}