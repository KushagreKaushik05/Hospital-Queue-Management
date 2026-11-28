package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.admin.UserResponse;
import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.entity.AuditLog;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import com.kushagre.hospital_queue_system.entity.enums.AuditEntityType;
import com.kushagre.hospital_queue_system.entity.enums.Role;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.mapper.UserMapper;
import com.kushagre.hospital_queue_system.repository.UserRepository;
import com.kushagre.hospital_queue_system.service.AuditService;
import com.kushagre.hospital_queue_system.service.UserAccountService;
import com.kushagre.hospital_queue_system.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserServiceImpl
        implements UserService {

    private final UserRepository userRepository;

    private final UserMapper userMapper;

    private final UserAccountService userAccountService;

    private final AuditService auditService;


    // ============================================================
    // GET ACTIVE USERS
    // ============================================================

    @Override
    public List<UserResponse> getAllUsers() {

        return userRepository
                .findByAccountStatus(
                        AccountStatus.ACTIVE
                )
                .stream()
                .map(userMapper::toResponse)
                .toList();
    }


    // ============================================================
    // EXISTING PAGINATION
    // ============================================================

    @Override
    public PageResponse<UserResponse> getAllUsersPaged(
            int page,
            int size
    ) {

        return getAllUsersPaged(
                page,
                size,
                "id",
                "asc"
        );
    }


    // ============================================================
    // PAGINATION + SORTING
    // ============================================================

    @Override
    public PageResponse<UserResponse> getAllUsersPaged(

            int page,

            int size,

            String sortBy,

            String sortDirection
    ) {

        validatePagination(
                page,
                size
        );

        Pageable pageable =
                createPageable(
                        page,
                        size,
                        sortBy,
                        sortDirection
                );

        Page<User> userPage =
                userRepository.findByAccountStatus(
                        AccountStatus.ACTIVE,
                        pageable
                );

        return buildPageResponse(
                userPage
        );
    }


    // ============================================================
    // SEARCH + FILTER + PAGINATION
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

        validatePagination(
                page,
                size
        );

        search =
                normalize(search);

        Pageable pageable =
                createPageable(
                        page,
                        size,
                        sortBy,
                        sortDirection
                );

        Page<User> userPage =
                userRepository.searchUsers(
                        search,
                        role,
                        accountStatus,
                        pageable
                );

        return buildPageResponse(
                userPage
        );
    }


    // ============================================================
    // GET ACTIVE USER BY ID
    // ============================================================

    @Override
    public UserResponse getUserById(
            Long id
    ) {

        User user =
                userRepository
                        .findByIdAndAccountStatus(
                                id,
                                AccountStatus.ACTIVE
                        )
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Active user not found."
                                )
                        );

        return userMapper.toResponse(
                user
        );
    }


    // ============================================================
    // GET USER BY ID
    // INCLUDING INACTIVE
    // ============================================================

    @Override
    public UserResponse getUserById(
            Long id,
            boolean includeInactive
    ) {

        User user;

        if (includeInactive) {

            user =
                    userRepository
                            .findById(id)
                            .orElseThrow(() ->
                                    new ResourceNotFoundException(
                                            "User not found."
                                    )
                            );

        } else {

            user =
                    userRepository
                            .findByIdAndAccountStatus(
                                    id,
                                    AccountStatus.ACTIVE
                            )
                            .orElseThrow(() ->
                                    new ResourceNotFoundException(
                                            "Active user not found."
                                    )
                            );
        }

        return userMapper.toResponse(
                user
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

        User user =
                userRepository
                        .findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "User not found."
                                )
                        );

        if (
                user.getAccountStatus()
                        == AccountStatus.INACTIVE
        ) {
            return;
        }

        AccountStatus previousStatus =
                user.getAccountStatus();

        userAccountService.deactivateAccount(
                user
        );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.USER.name()
                        )
                        .entityId(
                                user.getId().toString()
                        )
                        .action(
                                AuditAction.USER_DEACTIVATED
                        )
                        .oldValue(
                                previousStatus.name()
                        )
                        .newValue(
                                AccountStatus.INACTIVE.name()
                        )
                        .build()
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

        User user =
                userRepository
                        .findById(id)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "User not found."
                                )
                        );

        if (
                user.getAccountStatus()
                        == AccountStatus.ACTIVE
        ) {
            return;
        }

        AccountStatus previousStatus =
                user.getAccountStatus();

        userAccountService.reactivateAccount(
                user
        );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.USER.name()
                        )
                        .entityId(
                                user.getId().toString()
                        )
                        .action(
                                AuditAction.USER_REACTIVATED
                        )
                        .oldValue(
                                previousStatus.name()
                        )
                        .newValue(
                                AccountStatus.ACTIVE.name()
                        )
                        .build()
        );
    }


    // ============================================================
    // PAGEABLE
    // ============================================================

    private Pageable createPageable(

            int page,

            int size,

            String sortBy,

            String sortDirection
    ) {

        String field =
                normalizeSortField(sortBy);

        Sort.Direction direction =
                "desc".equalsIgnoreCase(sortDirection)
                        ? Sort.Direction.DESC
                        : Sort.Direction.ASC;

        return PageRequest.of(
                page,
                size,
                Sort.by(
                        direction,
                        field
                )
        );
    }


    // ============================================================
    // SORT FIELD VALIDATION
    // ============================================================

    private String normalizeSortField(
            String sortBy
    ) {

        if (sortBy == null || sortBy.isBlank()) {
            return "id";
        }

        Set<String> allowedFields =
                Set.of(
                        "id",
                        "fullName",
                        "email",
                        "phone",
                        "role",
                        "accountStatus",
                        "createdAt"
                );

        if (!allowedFields.contains(sortBy)) {
            throw new IllegalArgumentException(
                    "Invalid user sort field."
            );
        }

        return sortBy;
    }


    // ============================================================
    // VALIDATE PAGINATION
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
    // NORMALIZE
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


    // ============================================================
    // PAGE RESPONSE
    // ============================================================

    private PageResponse<UserResponse> buildPageResponse(
            Page<User> userPage
    ) {

        return PageResponse
                .<UserResponse>builder()
                .content(
                        userPage
                                .getContent()
                                .stream()
                                .map(userMapper::toResponse)
                                .toList()
                )
                .page(
                        userPage.getNumber()
                )
                .size(
                        userPage.getSize()
                )
                .totalElements(
                        userPage.getTotalElements()
                )
                .totalPages(
                        userPage.getTotalPages()
                )
                .first(
                        userPage.isFirst()
                )
                .last(
                        userPage.isLast()
                )
                .empty(
                        userPage.isEmpty()
                )
                .build();
    }
}