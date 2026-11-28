package com.kushagre.hospital_queue_system.dto.admin;

import com.kushagre.hospital_queue_system.entity.enums.Role;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class UpdateUserRoleRequest {

    @NotNull(message = "Role is required")
    private Role role;
}
