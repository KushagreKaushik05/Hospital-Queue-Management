package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.entity.Admin;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.Receptionist;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.repository.AdminRepository;
import com.kushagre.hospital_queue_system.repository.DoctorRepository;
import com.kushagre.hospital_queue_system.repository.PatientRepository;
import com.kushagre.hospital_queue_system.repository.ReceptionistRepository;
import com.kushagre.hospital_queue_system.repository.UserRepository;
import com.kushagre.hospital_queue_system.service.CurrentUserService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CurrentUserServiceImpl implements CurrentUserService {

    private final UserRepository userRepository;

    private final PatientRepository patientRepository;

    private final DoctorRepository doctorRepository;

    private final ReceptionistRepository receptionistRepository;

    private final AdminRepository adminRepository;

    @Override
    public User getCurrentUser() {

        Authentication authentication =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication();

        String email = authentication.getName();

        return userRepository
                .findByEmail(email)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Authenticated user not found."
                        )
                );
    }

    @Override
    public Patient getCurrentPatient() {

        return patientRepository
                .findByUser(getCurrentUser())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Patient profile not found."
                        )
                );
    }

    @Override
    public Doctor getCurrentDoctor() {

        return doctorRepository
                .findByUser(getCurrentUser())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Doctor profile not found."
                        )
                );
    }

    @Override
    public Receptionist getCurrentReceptionist() {

        return receptionistRepository
                .findByUser(getCurrentUser())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Receptionist profile not found."
                        )
                );
    }

    @Override
    public Admin getCurrentAdmin() {

        return adminRepository
                .findByUser(getCurrentUser())
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Admin profile not found."
                        )
                );
    }
}