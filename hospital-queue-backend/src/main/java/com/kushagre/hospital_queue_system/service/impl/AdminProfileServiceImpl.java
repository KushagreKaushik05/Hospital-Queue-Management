package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.admin.AdminResponse;
import com.kushagre.hospital_queue_system.dto.admin.CreateAdminRequest;
import com.kushagre.hospital_queue_system.dto.internal.UserCreationRequest;
import com.kushagre.hospital_queue_system.entity.Admin;
import com.kushagre.hospital_queue_system.entity.AuditLog;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import com.kushagre.hospital_queue_system.entity.enums.AuditEntityType;
import com.kushagre.hospital_queue_system.entity.enums.Role;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.mapper.AdminMapper;
import com.kushagre.hospital_queue_system.repository.AdminRepository;
import com.kushagre.hospital_queue_system.service.AdminProfileService;
import com.kushagre.hospital_queue_system.service.AuditService;
import com.kushagre.hospital_queue_system.service.CurrentUserService;
import com.kushagre.hospital_queue_system.service.UserCreationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class AdminProfileServiceImpl
        implements AdminProfileService {

    private final AdminRepository adminRepository;

    private final AdminMapper adminMapper;

    private final UserCreationService userCreationService;

    private final CurrentUserService currentUserService;

    private final AuditService auditService;


    // ============================================================
    // CREATE ADMIN
    // ============================================================

    @Override
    public AdminResponse createAdmin(
            CreateAdminRequest request
    ) {

        UserCreationRequest userRequest =
                UserCreationRequest.builder()
                        .fullName(
                                request.getFullName()
                        )
                        .email(
                                request.getEmail()
                        )
                        .password(
                                request.getPassword()
                        )
                        .phone(
                                request.getPhone()
                        )
                        .role(
                                Role.ADMIN
                        )
                        .build();

        User user =
                userCreationService.createUser(
                        userRequest
                );

        Admin admin =
                adminMapper.toEntity(
                        user,
                        generateEmployeeId(),
                        request.getDepartment()
                );

        Admin savedAdmin =
                adminRepository.save(
                        admin
                );


        // ========================================================
        // AUDIT
        // ========================================================

        AuditLog auditLog =
                AuditLog.builder()

                        .entityType(
                                AuditEntityType.ADMIN.name()
                        )

                        .entityId(
                                savedAdmin
                                        .getId()
                                        .toString()
                        )

                        .action(
                                AuditAction.USER_CREATED
                        )

                        .build();

        auditService.save(
                auditLog
        );

        return adminMapper.toResponse(
                savedAdmin
        );
    }


    // ============================================================
    // CURRENT ADMIN
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public AdminResponse getCurrentAdmin() {

        User currentUser =
                currentUserService.getCurrentUser();

        Admin admin =
                adminRepository
                        .findByUser(currentUser)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Admin profile not found."
                                )
                        );

        return adminMapper.toResponse(
                admin
        );
    }


    // ============================================================
    // GET ADMIN
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public AdminResponse getAdmin(
            Long adminId
    ) {

        Admin admin =
                adminRepository
                        .findById(adminId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Admin not found."
                                )
                        );

        return adminMapper.toResponse(
                admin
        );
    }


    // ============================================================
    // GET ALL ADMINS
    // ============================================================

    @Override
    @Transactional(readOnly = true)
    public List<AdminResponse> getAllAdmins() {

        return adminRepository
                .findAll()
                .stream()
                .map(adminMapper::toResponse)
                .toList();
    }


    // ============================================================
    // EMPLOYEE ID
    // ============================================================

    private String generateEmployeeId() {

        return adminRepository
                .findTopByOrderByIdDesc()
                .map(admin -> {

                    String employeeId =
                            admin.getEmployeeId();

                    int next =
                            Integer.parseInt(
                                    employeeId.substring(3)
                            ) + 1;

                    return String.format(
                            "ADM%04d",
                            next
                    );
                })
                .orElse(
                        "ADM0001"
                );
    }
}