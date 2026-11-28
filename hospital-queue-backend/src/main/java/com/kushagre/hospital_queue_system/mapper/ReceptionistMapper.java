package com.kushagre.hospital_queue_system.mapper;

import com.kushagre.hospital_queue_system.dto.receptionist.ReceptionistResponse;
import com.kushagre.hospital_queue_system.entity.Receptionist;
import com.kushagre.hospital_queue_system.entity.User;
import org.springframework.stereotype.Component;

@Component
public class ReceptionistMapper {

    public Receptionist toEntity(
            User user,
            String employeeId,
            String department,
            String counterNumber
    ) {

        return Receptionist.builder()
                .user(user)
                .employeeId(employeeId)
                .department(department)
                .counterNumber(counterNumber)
                .build();
    }

    public ReceptionistResponse toResponse(
            Receptionist receptionist
    ) {

        User user = receptionist.getUser();

        return ReceptionistResponse.builder()
                .id(receptionist.getId())
                .employeeId(receptionist.getEmployeeId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .department(receptionist.getDepartment())
                .counterNumber(receptionist.getCounterNumber())
                .accountStatus(user.getAccountStatus())
                .build();
    }
}