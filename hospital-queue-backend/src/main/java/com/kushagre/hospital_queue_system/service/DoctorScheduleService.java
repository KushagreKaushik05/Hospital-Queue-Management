package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.schedule.CreateDoctorScheduleRequest;
import com.kushagre.hospital_queue_system.dto.schedule.DoctorScheduleResponse;
import com.kushagre.hospital_queue_system.dto.schedule.UpdateDoctorScheduleRequest;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;

public interface DoctorScheduleService {

    // ============================================================
    // CREATE
    // ============================================================

    DoctorScheduleResponse createSchedule(
            CreateDoctorScheduleRequest request
    );


    // ============================================================
    // UPDATE
    // ============================================================

    DoctorScheduleResponse updateSchedule(
            DayOfWeek dayOfWeek,
            LocalDate effectiveFrom,
            UpdateDoctorScheduleRequest request
    );


    // ============================================================
    // GET EFFECTIVE SCHEDULE FOR A DAY
    // ============================================================

    DoctorScheduleResponse getSchedule(
            DayOfWeek dayOfWeek,
            LocalDate date
    );


    // ============================================================
    // GET EFFECTIVE WEEK SCHEDULE
    // ============================================================

    List<DoctorScheduleResponse> getMySchedules(
            LocalDate date
    );


    // ============================================================
    // DELETE
    // ============================================================

    void deleteSchedule(
            DayOfWeek dayOfWeek,
            LocalDate effectiveFrom
    );
}