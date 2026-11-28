package com.kushagre.hospital_queue_system.dto.receptionist;

import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import lombok.Builder;

@Builder
public record ReceptionistResponse(

        Long id,

        String employeeId,

        String fullName,

        String email,

        String phone,

        String department,

        String counterNumber,

        AccountStatus accountStatus

) {
}