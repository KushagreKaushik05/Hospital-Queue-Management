package com.kushagre.hospital_queue_system.dto.internal;

import com.kushagre.hospital_queue_system.entity.enums.Role;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class UserCreationRequest {

    private String fullName;

    private String email;

    private String password;

    private String phone;

    private Role role;
}