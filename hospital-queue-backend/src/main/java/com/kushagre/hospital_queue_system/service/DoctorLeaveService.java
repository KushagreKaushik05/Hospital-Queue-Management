package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.schedule.CreateDoctorLeaveRequest;
import com.kushagre.hospital_queue_system.dto.schedule.DoctorLeaveResponse;
import com.kushagre.hospital_queue_system.dto.schedule.UpdateDoctorLeaveRequest;

import java.time.LocalDate;
import java.util.List;

public interface DoctorLeaveService {

    DoctorLeaveResponse createLeave(
            CreateDoctorLeaveRequest request
    );

    DoctorLeaveResponse updateLeave(
            LocalDate leaveDate,
            UpdateDoctorLeaveRequest request
    );

    DoctorLeaveResponse getLeave(
            LocalDate leaveDate
    );

    List<DoctorLeaveResponse> getMyLeaves();

    void deleteLeave(
            LocalDate leaveDate
    );

}