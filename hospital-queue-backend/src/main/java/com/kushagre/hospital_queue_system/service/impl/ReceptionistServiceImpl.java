package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.internal.UserCreationRequest;
import com.kushagre.hospital_queue_system.dto.receptionist.CreateReceptionistRequest;
import com.kushagre.hospital_queue_system.dto.receptionist.ReceptionistResponse;

import com.kushagre.hospital_queue_system.entity.AuditLog;
import com.kushagre.hospital_queue_system.entity.Receptionist;
import com.kushagre.hospital_queue_system.entity.User;

import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import com.kushagre.hospital_queue_system.entity.enums.AuditEntityType;
import com.kushagre.hospital_queue_system.entity.enums.Role;

import com.kushagre.hospital_queue_system.mapper.ReceptionistMapper;
import com.kushagre.hospital_queue_system.repository.ReceptionistRepository;

import com.kushagre.hospital_queue_system.service.AuditService;
import com.kushagre.hospital_queue_system.service.CurrentUserService;
import com.kushagre.hospital_queue_system.service.ReceptionistService;
import com.kushagre.hospital_queue_system.service.UserAccountService;
import com.kushagre.hospital_queue_system.service.UserCreationService;

import com.kushagre.hospital_queue_system.service.generator.EmployeeIdGeneratorService;
import com.kushagre.hospital_queue_system.service.helper.ReceptionistHelperService;

import lombok.RequiredArgsConstructor;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ReceptionistServiceImpl
        implements ReceptionistService {

    private final ReceptionistRepository receptionistRepository;

    private final ReceptionistMapper receptionistMapper;

    private final UserCreationService userCreationService;

    private final CurrentUserService currentUserService;

    private final EmployeeIdGeneratorService employeeIdGeneratorService;

    private final ReceptionistHelperService receptionistHelperService;

    private final UserAccountService userAccountService;

    private final AuditService auditService;


    // ============================================================
    // CREATE RECEPTIONIST
    // ============================================================

    @Override
    @Transactional
    public ReceptionistResponse createReceptionist(
            CreateReceptionistRequest request
    ) {

        UserCreationRequest userRequest =
                UserCreationRequest.builder()
                        .fullName(request.getFullName())
                        .email(request.getEmail())
                        .password(request.getPassword())
                        .phone(request.getPhone())
                        .role(Role.RECEPTIONIST)
                        .build();

        User user =
                userCreationService.createUser(
                        userRequest
                );

        String employeeId =
                employeeIdGeneratorService
                        .generateReceptionistEmployeeId();

        Receptionist receptionist =
                receptionistMapper.toEntity(
                        user,
                        employeeId,
                        request.getDepartment(),
                        request.getCounterNumber()
                );

        Receptionist savedReceptionist =
                receptionistRepository.save(
                        receptionist
                );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.RECEPTIONIST.name()
                        )
                        .entityId(
                                savedReceptionist
                                        .getId()
                                        .toString()
                        )
                        .action(
                                AuditAction.RECEPTIONIST_CREATED
                        )
                        .oldValue(null)
                        .newValue(
                                "RECEPTIONIST_CREATED"
                        )
                        .build()
        );

        return receptionistMapper.toResponse(
                savedReceptionist
        );
    }


    // ============================================================
    // GET CURRENT RECEPTIONIST
    // ============================================================

    @Override
    public ReceptionistResponse getCurrentReceptionist() {

        User currentUser =
                currentUserService.getCurrentUser();

        Receptionist receptionist =
                receptionistHelperService
                        .getReceptionistOrThrow(
                                currentUser
                        );

        return receptionistMapper.toResponse(
                receptionist
        );
    }


    // ============================================================
    // GET RECEPTIONIST BY ID
    // ============================================================

    @Override
    public ReceptionistResponse getReceptionist(
            Long receptionistId
    ) {

        Receptionist receptionist =
                receptionistHelperService
                        .getReceptionistOrThrow(
                                receptionistId
                        );

        return receptionistMapper.toResponse(
                receptionist
        );
    }


    // ============================================================
    // GET ALL ACTIVE RECEPTIONISTS
    // ============================================================

    @Override
    public List<ReceptionistResponse> getAllReceptionists() {

        return receptionistRepository
                .findByUserAccountStatus(
                        AccountStatus.ACTIVE,
                        PageRequest.of(
                                0,
                                Integer.MAX_VALUE,
                                Sort.by(
                                        Sort.Direction.ASC,
                                        "id"
                                )
                        )
                )
                .getContent()
                .stream()
                .map(receptionistMapper::toResponse)
                .toList();
    }


    // ============================================================
    // GET ACTIVE RECEPTIONISTS - PAGINATED
    // ============================================================

    @Override
    public PageResponse<ReceptionistResponse>
    getAllReceptionistsPaged(
            int page,
            int size
    ) {

        validatePagination(
                page,
                size
        );

        Pageable pageable =
                PageRequest.of(
                        page,
                        size,
                        Sort.by(
                                Sort.Direction.ASC,
                                "id"
                        )
                );

        Page<Receptionist> receptionistPage =
                receptionistRepository
                        .findByUserAccountStatus(
                                AccountStatus.ACTIVE,
                                pageable
                        );

        return buildPageResponse(
                receptionistPage
        );
    }


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Override
    public PageResponse<ReceptionistResponse>
    searchReceptionists(

            String search,

            String department,

            String counterNumber,

            AccountStatus accountStatus,

            int page,

            int size
    ) {

        validatePagination(
                page,
                size
        );

        search = normalize(search);
        department = normalize(department);
        counterNumber = normalize(counterNumber);

        Pageable pageable =
                PageRequest.of(
                        page,
                        size,
                        Sort.by(
                                Sort.Direction.ASC,
                                "id"
                        )
                );

        Page<Receptionist> receptionistPage =
                receptionistRepository.searchReceptionists(
                        search,
                        department,
                        counterNumber,
                        accountStatus,
                        pageable
                );

        return buildPageResponse(
                receptionistPage
        );
    }


    // ============================================================
    // DELETE MY ACCOUNT
    // ============================================================

    @Override
    @Transactional
    public void deleteMyAccount() {

        User currentUser =
                currentUserService.getCurrentUser();

        Receptionist receptionist =
                receptionistHelperService
                        .getReceptionistOrThrow(
                                currentUser
                        );

        userAccountService.deactivateAccount(
                receptionist.getUser()
        );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.RECEPTIONIST.name()
                        )
                        .entityId(
                                receptionist
                                        .getId()
                                        .toString()
                        )
                        .action(
                                AuditAction.USER_DEACTIVATED
                        )
                        .oldValue(
                                AccountStatus.ACTIVE.name()
                        )
                        .newValue(
                                AccountStatus.INACTIVE.name()
                        )
                        .build()
        );
    }


    // ============================================================
    // DELETE / DEACTIVATE RECEPTIONIST - ADMIN
    // ============================================================

    @Override
    @Transactional
    public void deleteReceptionist(
            Long receptionistId
    ) {

        Receptionist receptionist =
                receptionistHelperService
                        .getReceptionistOrThrow(
                                receptionistId
                        );

        userAccountService.deactivateAccount(
                receptionist.getUser()
        );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.RECEPTIONIST.name()
                        )
                        .entityId(
                                receptionist
                                        .getId()
                                        .toString()
                        )
                        .action(
                                AuditAction.USER_DEACTIVATED
                        )
                        .oldValue(
                                AccountStatus.ACTIVE.name()
                        )
                        .newValue(
                                AccountStatus.INACTIVE.name()
                        )
                        .build()
        );
    }


    // ============================================================
    // BUILD PAGE RESPONSE
    // ============================================================

    private PageResponse<ReceptionistResponse>
    buildPageResponse(
            Page<Receptionist> receptionistPage
    ) {

        List<ReceptionistResponse> content =
                receptionistPage
                        .getContent()
                        .stream()
                        .map(receptionistMapper::toResponse)
                        .toList();

        return PageResponse.<ReceptionistResponse>builder()
                .content(content)
                .page(
                        receptionistPage.getNumber()
                )
                .size(
                        receptionistPage.getSize()
                )
                .totalElements(
                        receptionistPage.getTotalElements()
                )
                .totalPages(
                        receptionistPage.getTotalPages()
                )
                .first(
                        receptionistPage.isFirst()
                )
                .last(
                        receptionistPage.isLast()
                )
                .empty(
                        receptionistPage.isEmpty()
                )
                .build();
    }


    // ============================================================
    // PAGINATION VALIDATION
    // ============================================================

    private void validatePagination(
            int page,
            int size
    ) {

        if (page < 0) {

            throw new IllegalArgumentException(
                    "Page must be greater than or equal to 0."
            );
        }

        if (size < 1 || size > 100) {

            throw new IllegalArgumentException(
                    "Page size must be between 1 and 100."
            );
        }
    }


    // ============================================================
    // NORMALIZE SEARCH PARAMETERS
    // ============================================================

    private String normalize(
            String value
    ) {

        if (value == null) {
            return null;
        }

        String normalized =
                value.trim();

        return normalized.isEmpty()
                ? null
                : normalized;
    }
}