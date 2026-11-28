package com.kushagre.hospital_queue_system.mapper;

import com.kushagre.hospital_queue_system.dto.admin.AdminResponse;
import com.kushagre.hospital_queue_system.entity.Admin;
import com.kushagre.hospital_queue_system.entity.User;
import org.springframework.stereotype.Component;

@Component
public class AdminMapper {

    public Admin toEntity(
            User user,
            String employeeId,
            String department
    ) {

        return Admin.builder()
                .user(user)
                .employeeId(employeeId)
                .department(department)
                .build();
    }

    public AdminResponse toResponse(
            Admin admin
    ) {

        User user = admin.getUser();

        return AdminResponse.builder()
                .id(admin.getId())
                .employeeId(admin.getEmployeeId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .department(admin.getDepartment())
                .accountStatus(user.getAccountStatus())
                .build();
    }
}