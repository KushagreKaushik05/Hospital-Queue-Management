package com.kushagre.hospital_queue_system.mapper;


import com.kushagre.hospital_queue_system.dto.schedule.CreateDoctorLeaveRequest;
import com.kushagre.hospital_queue_system.dto.schedule.DoctorLeaveResponse;
import com.kushagre.hospital_queue_system.dto.schedule.UpdateDoctorLeaveRequest;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.DoctorLeave;
import org.springframework.stereotype.Component;

@Component
public class DoctorLeaveMapper {

    public DoctorLeave toEntity(
            CreateDoctorLeaveRequest request,
            Doctor doctor
    ) {

        return DoctorLeave.builder()
                .doctor(doctor)
                .leaveDate(request.leaveDate())
                .reason(request.reason())
                .build();
    }

    public DoctorLeaveResponse toResponse(
            DoctorLeave doctorLeave
    ) {

        return new DoctorLeaveResponse(
                doctorLeave.getId(),
                doctorLeave.getDoctor().getId(),
                doctorLeave.getDoctor().getUser().getFullName(),
                doctorLeave.getLeaveDate(),
                doctorLeave.getReason()
        );
    }

    public void updateEntity(
            DoctorLeave doctorLeave,
            UpdateDoctorLeaveRequest request
    ) {
        doctorLeave.setReason(request.reason());
    }
}