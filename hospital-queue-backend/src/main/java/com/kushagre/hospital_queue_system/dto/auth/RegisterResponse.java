package com.kushagre.hospital_queue_system.dto.auth;

import com.kushagre.hospital_queue_system.entity.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RegisterResponse {

    private String token;

    private Long userId;

    private String fullName;

    private String email;

    private Role role;

    private String message;
}