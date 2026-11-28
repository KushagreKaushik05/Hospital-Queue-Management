package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.admin.UserResponse;
import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.doctor.CreateDoctorAccountRequest;
import com.kushagre.hospital_queue_system.dto.doctor.DoctorResponse;
import com.kushagre.hospital_queue_system.dto.receptionist.CreateReceptionistRequest;
import com.kushagre.hospital_queue_system.dto.receptionist.ReceptionistResponse;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.Role;
import com.kushagre.hospital_queue_system.service.AdministrationService;
import com.kushagre.hospital_queue_system.service.DoctorService;
import com.kushagre.hospital_queue_system.service.ReceptionistService;
import com.kushagre.hospital_queue_system.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdministrationServiceImpl
        implements AdministrationService {

    private final DoctorService doctorService;

    private final ReceptionistService receptionistService;

    private final UserService userService;


    // ============================================================
    // CREATE DOCTOR
    // ============================================================

    @Override
    @Transactional
    public DoctorResponse createDoctor(
            CreateDoctorAccountRequest request
    ) {

        return doctorService.createDoctor(
                request
        );
    }


    // ============================================================
    // CREATE RECEPTIONIST
    // ============================================================

    @Override
    @Transactional
    public ReceptionistResponse createReceptionist(
            CreateReceptionistRequest request
    ) {

        return receptionistService.createReceptionist(
                request
        );
    }


    // ============================================================
    // DELETE RECEPTIONIST
    // ============================================================

    @Override
    @Transactional
    public void deleteReceptionist(
            Long receptionistId
    ) {

        receptionistService.deleteReceptionist(
                receptionistId
        );
    }


    // ============================================================
    // GET ALL USERS
    // ============================================================

    @Override
    public List<UserResponse> getAllUsers() {

        return userService.getAllUsers();
    }


    // ============================================================
    // GET USER BY ID
    // ============================================================

    @Override
    public UserResponse getUserById(
            Long id
    ) {

        return userService.getUserById(
                id
        );
    }


    // ============================================================
    // PAGINATED USERS
    // ============================================================

    @Override
    public PageResponse<UserResponse> getAllUsersPaged(
            int page,
            int size,
            String sortBy,
            String sortDirection
    ) {

        return userService.getAllUsersPaged(
                page,
                size,
                sortBy,
                sortDirection
        );
    }


    // ============================================================
    // SEARCH USERS
    // ============================================================

    @Override
    public PageResponse<UserResponse> searchUsers(

            String search,

            Role role,

            AccountStatus accountStatus,

            int page,

            int size,

            String sortBy,

            String sortDirection
    ) {

        return userService.searchUsers(
                search,
                role,
                accountStatus,
                page,
                size,
                sortBy,
                sortDirection
        );
    }


    // ============================================================
    // DEACTIVATE USER
    // ============================================================

    @Override
    @Transactional
    public void deactivateUser(
            Long id
    ) {

        userService.deactivateUser(
                id
        );
    }


    // ============================================================
    // REACTIVATE USER
    // ============================================================

    @Override
    @Transactional
    public void reactivateUser(
            Long id
    ) {

        userService.reactivateUser(
                id
        );
    }
}