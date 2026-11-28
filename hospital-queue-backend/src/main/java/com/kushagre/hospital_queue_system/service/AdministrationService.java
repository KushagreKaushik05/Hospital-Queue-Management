package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.admin.UserResponse;
import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.doctor.CreateDoctorAccountRequest;
import com.kushagre.hospital_queue_system.dto.doctor.DoctorResponse;
import com.kushagre.hospital_queue_system.dto.receptionist.CreateReceptionistRequest;
import com.kushagre.hospital_queue_system.dto.receptionist.ReceptionistResponse;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.Role;

import java.util.List;

public interface AdministrationService {

    // ============================================================
    // DOCTOR
    // ============================================================

    DoctorResponse createDoctor(
            CreateDoctorAccountRequest request
    );


    // ============================================================
    // RECEPTIONIST
    // ============================================================

    ReceptionistResponse createReceptionist(
            CreateReceptionistRequest request
    );

    void deleteReceptionist(
            Long receptionistId
    );


    // ============================================================
    // USERS
    // ============================================================

    List<UserResponse> getAllUsers();

    UserResponse getUserById(
            Long id
    );

    PageResponse<UserResponse> getAllUsersPaged(
            int page,
            int size,
            String sortBy,
            String sortDirection
    );

    PageResponse<UserResponse> searchUsers(
            String search,
            Role role,
            AccountStatus accountStatus,
            int page,
            int size,
            String sortBy,
            String sortDirection
    );


    // ============================================================
    // ACCOUNT MANAGEMENT
    // ============================================================

    void deactivateUser(
            Long id
    );

    void reactivateUser(
            Long id
    );
}