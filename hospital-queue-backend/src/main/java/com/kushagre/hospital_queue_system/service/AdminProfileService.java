package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.admin.AdminResponse;
import com.kushagre.hospital_queue_system.dto.admin.CreateAdminRequest;

import java.util.List;

public interface AdminProfileService {

    AdminResponse createAdmin(
            CreateAdminRequest request
    );

    AdminResponse getCurrentAdmin();

    AdminResponse getAdmin(
            Long adminId
    );

    List<AdminResponse> getAllAdmins();
}