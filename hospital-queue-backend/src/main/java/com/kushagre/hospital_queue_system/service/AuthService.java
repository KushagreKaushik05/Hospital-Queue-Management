package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.auth.LoginRequest;
import com.kushagre.hospital_queue_system.dto.auth.LoginResponse;
import com.kushagre.hospital_queue_system.dto.auth.RegisterRequest;
import com.kushagre.hospital_queue_system.dto.auth.RegisterResponse;

public interface AuthService {

    RegisterResponse register(
            RegisterRequest request
    );

    LoginResponse login(
            LoginRequest request
    );

}