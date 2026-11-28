package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.admin.AdminAppointmentResponse;
import com.kushagre.hospital_queue_system.dto.admin.AppointmentStatisticsResponse;
import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;

import java.time.LocalDate;
import java.util.List;

public interface AdminAppointmentService {

    // ============================================================
    // EXISTING METHODS
    // ============================================================

    List<AdminAppointmentResponse> getAllAppointments();

    List<AdminAppointmentResponse> getAppointmentsByDate(
            LocalDate date
    );

    List<AdminAppointmentResponse> getAppointmentsByStatus(
            AppointmentStatus status
    );

    List<AdminAppointmentResponse> getAppointmentsByDoctor(
            Long doctorId
    );

    List<AdminAppointmentResponse> getAppointmentsByPatient(
            Long patientId
    );

    AppointmentStatisticsResponse getDashboardStatistics();


    // ============================================================
    // PAGINATED METHODS
    // ============================================================

    PageResponse<AdminAppointmentResponse> getAllAppointments(
            int page,
            int size,
            String sortBy,
            String sortDirection
    );

    PageResponse<AdminAppointmentResponse> getAppointmentsByDate(
            LocalDate date,
            int page,
            int size,
            String sortBy,
            String sortDirection
    );

    PageResponse<AdminAppointmentResponse> getAppointmentsByStatus(
            AppointmentStatus status,
            int page,
            int size,
            String sortBy,
            String sortDirection
    );

    PageResponse<AdminAppointmentResponse> getAppointmentsByDoctor(
            Long doctorId,
            int page,
            int size,
            String sortBy,
            String sortDirection
    );

    PageResponse<AdminAppointmentResponse> getAppointmentsByPatient(
            Long patientId,
            int page,
            int size,
            String sortBy,
            String sortDirection
    );


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    PageResponse<AdminAppointmentResponse> searchAppointments(
            String search,
            LocalDate date,
            AppointmentStatus status,
            Long doctorId,
            Long patientId,
            int page,
            int size,
            String sortBy,
            String sortDirection
    );
}