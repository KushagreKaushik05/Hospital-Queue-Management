package com.kushagre.hospital_queue_system.mapper;

import com.kushagre.hospital_queue_system.dto.doctor.CreateDoctorAccountRequest;
import com.kushagre.hospital_queue_system.dto.doctor.DoctorResponse;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.User;
import org.springframework.stereotype.Component;

@Component
public class DoctorMapper {

    public Doctor toEntity(
            User user,
            String employeeId,
            CreateDoctorAccountRequest request
    ) {

        return Doctor.builder()
                .user(user)
                .employeeId(employeeId)
                .department(request.getDepartment())
                .specialization(request.getSpecialization())
                .qualification(request.getQualification())
                .experienceYears(request.getExperienceYears())
                .consultationFee(request.getConsultationFee())
                .build();
    }

    public DoctorResponse toResponse(
            Doctor doctor
    ) {

        return DoctorResponse.builder()
                .doctorId(doctor.getId())
                .userId(doctor.getUser().getId())
                .employeeId(doctor.getEmployeeId())
                .fullName(doctor.getUser().getFullName())
                .email(doctor.getUser().getEmail())
                .role(doctor.getUser().getRole())
                .specialization(doctor.getSpecialization())
                .department(doctor.getDepartment())
                .qualification(doctor.getQualification())
                .experienceYears(doctor.getExperienceYears())
                .consultationFee(doctor.getConsultationFee())
                .build();
    }
}