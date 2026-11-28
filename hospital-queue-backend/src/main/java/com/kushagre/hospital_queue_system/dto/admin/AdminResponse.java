package com.kushagre.hospital_queue_system.dto.admin;

import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import lombok.Builder;

@Builder
public record AdminResponse(

        Long id,

        String employeeId,

        String fullName,

        String email,

        String phone,

        String department,

        AccountStatus accountStatus

) {
}