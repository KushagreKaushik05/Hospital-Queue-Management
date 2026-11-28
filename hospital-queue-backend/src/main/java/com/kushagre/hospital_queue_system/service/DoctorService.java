package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.doctor.CreateDoctorAccountRequest;
import com.kushagre.hospital_queue_system.dto.doctor.DoctorResponse;
import com.kushagre.hospital_queue_system.dto.doctor.UpdateDoctorRequest;
import com.kushagre.hospital_queue_system.entity.enums.Department;
import com.kushagre.hospital_queue_system.entity.enums.Specialization;

import java.util.List;

public interface DoctorService {

    // ============================================================
    // CREATE DOCTOR
    // ============================================================

    DoctorResponse createDoctor(
            CreateDoctorAccountRequest request
    );


    // ============================================================
    // CURRENT DOCTOR
    // ============================================================

    DoctorResponse getMyProfile();


    // ============================================================
    // UPDATE CURRENT DOCTOR
    // ============================================================

    DoctorResponse updateMyProfile(
            UpdateDoctorRequest request
    );


    // ============================================================
    // GET DOCTOR BY ID
    // ============================================================

    DoctorResponse getDoctorById(
            Long id
    );


    // ============================================================
    // GET ALL ACTIVE DOCTORS
    // ============================================================

    List<DoctorResponse> getAllDoctors();


    // ============================================================
    // GET PAGINATED ACTIVE DOCTORS
    // ============================================================

    PageResponse<DoctorResponse> getAllDoctorsPaged(
            int page,
            int size
    );


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    PageResponse<DoctorResponse> searchDoctors(
            String search,
            Department department,
            Specialization specialization,
            int page,
            int size
    );


    // ============================================================
    // GET DOCTORS BY DEPARTMENT
    // ============================================================

    List<DoctorResponse> getDoctorsByDepartment(
            Department department
    );


    // ============================================================
    // GET DOCTORS BY SPECIALIZATION
    // ============================================================

    List<DoctorResponse> getDoctorsBySpecialization(
            Specialization specialization
    );


    // ============================================================
    // DELETE / DEACTIVATE DOCTOR
    // ============================================================

    void deleteDoctor(
            Long id
    );
}