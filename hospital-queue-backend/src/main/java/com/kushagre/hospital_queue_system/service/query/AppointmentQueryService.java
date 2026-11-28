package com.kushagre.hospital_queue_system.service.query;

import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;

import java.time.LocalDate;
import java.util.List;

public interface AppointmentQueryService {

    List<AppointmentResponse> getPatientAppointments(
            Patient patient
    );

    List<AppointmentResponse> getPatientAppointmentsByStatus(
            Patient patient,
            AppointmentStatus status
    );

    AppointmentResponse getAppointment(
            String appointmentNumber
    );

    List<AppointmentResponse> getDoctorAppointments(
            Doctor doctor,
            LocalDate date
    );

    List<AppointmentResponse> getDoctorAppointmentsByStatus(
            Doctor doctor,
            AppointmentStatus status
    );

    List<AppointmentResponse> getTodayAppointments();

    List<AppointmentResponse> getWaitingAppointments();

    List<AppointmentResponse> getAppointmentsByStatus(
            AppointmentStatus status
    );
}