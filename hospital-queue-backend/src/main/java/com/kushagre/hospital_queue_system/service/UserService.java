package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.admin.UserResponse;
import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.Role;

import java.util.List;

public interface UserService {

    // ============================================================
    // EXISTING
    // ============================================================

    List<UserResponse> getAllUsers();

    UserResponse getUserById(
            Long id
    );

    UserResponse getUserById(
            Long id,
            boolean includeInactive
    );

    void deactivateUser(
            Long id
    );

    void reactivateUser(
            Long id
    );


    // ============================================================
    // PAGINATION
    // ============================================================

    PageResponse<UserResponse> getAllUsersPaged(
            int page,
            int size
    );


    // ============================================================
    // PAGINATION + SORTING
    // ============================================================

    PageResponse<UserResponse> getAllUsersPaged(
            int page,
            int size,
            String sortBy,
            String sortDirection
    );


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    PageResponse<UserResponse> searchUsers(
            String search,
            Role role,
            AccountStatus accountStatus,
            int page,
            int size,
            String sortBy,
            String sortDirection
    );
}