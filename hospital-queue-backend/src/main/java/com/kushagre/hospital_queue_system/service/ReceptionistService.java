package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.receptionist.CreateReceptionistRequest;
import com.kushagre.hospital_queue_system.dto.receptionist.ReceptionistResponse;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;

import java.util.List;

public interface ReceptionistService {

    // ============================================================
    // CREATE
    // ============================================================

    ReceptionistResponse createReceptionist(
            CreateReceptionistRequest request
    );


    // ============================================================
    // CURRENT RECEPTIONIST
    // ============================================================

    ReceptionistResponse getCurrentReceptionist();


    // ============================================================
    // GET BY ID
    // ============================================================

    ReceptionistResponse getReceptionist(
            Long receptionistId
    );


    // ============================================================
    // GET ALL ACTIVE
    // ============================================================

    List<ReceptionistResponse> getAllReceptionists();


    // ============================================================
    // PAGINATION
    // ============================================================

    PageResponse<ReceptionistResponse> getAllReceptionistsPaged(
            int page,
            int size
    );


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    PageResponse<ReceptionistResponse> searchReceptionists(
            String search,
            String department,
            String counterNumber,
            AccountStatus accountStatus,
            int page,
            int size
    );


    // ============================================================
    // DELETE MY ACCOUNT
    // ============================================================

    void deleteMyAccount();


    // ============================================================
    // DELETE / DEACTIVATE RECEPTIONIST - ADMIN
    // ============================================================

    void deleteReceptionist(
            Long receptionistId
    );
}