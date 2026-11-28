package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.patient.PatientResponse;
import com.kushagre.hospital_queue_system.dto.patient.UpdatePatientRequest;
import com.kushagre.hospital_queue_system.entity.enums.BloodGroup;
import com.kushagre.hospital_queue_system.entity.enums.Gender;

import java.util.List;

public interface PatientService {

    // ============================================================
    // GET MY PROFILE
    // ============================================================

    PatientResponse getMyProfile();


    // ============================================================
    // UPDATE MY PROFILE
    // ============================================================

    PatientResponse updateMyProfile(
            UpdatePatientRequest request
    );


    // ============================================================
    // GET PATIENT BY ID
    // ============================================================

    PatientResponse getPatientById(
            Long patientId
    );


    // ============================================================
    // GET ALL ACTIVE PATIENTS
    // ============================================================

    List<PatientResponse> getAllPatients();


    // ============================================================
    // PAGINATION + SEARCH + FILTER
    // ============================================================

    PageResponse<PatientResponse> getAllPatientsPaged(
            int page,
            int size,
            String search,
            Gender gender,
            BloodGroup bloodGroup
    );


    // ============================================================
    // DELETE MY ACCOUNT
    // ============================================================

    void deleteMyAccount();


    // ============================================================
    // DELETE PATIENT - ADMIN
    // ============================================================

    void deletePatient(
            Long patientId
    );
}