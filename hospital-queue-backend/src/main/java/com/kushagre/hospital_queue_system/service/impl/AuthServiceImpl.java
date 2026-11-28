package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.auth.LoginRequest;
import com.kushagre.hospital_queue_system.dto.auth.LoginResponse;
import com.kushagre.hospital_queue_system.dto.auth.RegisterRequest;
import com.kushagre.hospital_queue_system.dto.auth.RegisterResponse;
import com.kushagre.hospital_queue_system.dto.internal.UserCreationRequest;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.Role;
import com.kushagre.hospital_queue_system.repository.PatientRepository;
import com.kushagre.hospital_queue_system.service.AuthService;
import com.kushagre.hospital_queue_system.service.JwtService;
import com.kushagre.hospital_queue_system.service.UserCreationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AuthServiceImpl implements AuthService {

    private final PatientRepository patientRepository;

    private final JwtService jwtService;

    private final AuthenticationManager authenticationManager;

    private final UserCreationService userCreationService;

    @Override
    @Transactional
    public RegisterResponse register(
            RegisterRequest request
    ) {

        User user = userCreationService.createUser(
                UserCreationRequest.builder()
                        .fullName(request.getFullName())
                        .email(request.getEmail())
                        .password(request.getPassword())
                        .phone(request.getPhone())
                        .role(Role.PATIENT)
                        .build()
        );

        Patient patient = Patient.builder()
                .dateOfBirth(request.getDateOfBirth())
                .gender(request.getGender())
                .bloodGroup(request.getBloodGroup())
                .address(request.getAddress())
                .emergencyContact(request.getEmergencyContact())
                .user(user)
                .build();

        patientRepository.save(patient);

        String token = jwtService.generateToken(user);

        return RegisterResponse.builder()
                .token(token)
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole())
                .message("Patient registered successfully.")
                .build();
    }

    @Override
    public LoginResponse login(
            LoginRequest request
    ) {

        Authentication authentication =
                authenticationManager.authenticate(
                        new UsernamePasswordAuthenticationToken(
                                request.getEmail(),
                                request.getPassword()
                        )
                );

        User user = (User) authentication.getPrincipal();

        String token =
                jwtService.generateToken(user);

        return LoginResponse.builder()
                .token(token)
                .userId(user.getId())
                .fullName(user.getFullName())
                .email(user.getEmail())
                .role(user.getRole())
                .message("Login successful.")
                .build();
    }
}