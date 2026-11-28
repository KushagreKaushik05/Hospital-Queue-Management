package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;
import com.kushagre.hospital_queue_system.dto.admin.UserResponse;
import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.doctor.CreateDoctorAccountRequest;
import com.kushagre.hospital_queue_system.dto.doctor.DoctorResponse;
import com.kushagre.hospital_queue_system.dto.receptionist.CreateReceptionistRequest;
import com.kushagre.hospital_queue_system.dto.receptionist.ReceptionistResponse;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.Role;
import com.kushagre.hospital_queue_system.service.AdministrationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(
        name = "Administration",
        description = "Administrative APIs for managing doctors, receptionists, and users."
)
@SecurityRequirement(
        name = OpenApiConfig.SECURITY_SCHEME_NAME
)
@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdministrationController {

    private final AdministrationService administrationService;


    // ============================================================
    // CREATE DOCTOR
    // ============================================================

    @Operation(
            summary = "Create doctor account"
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Doctor created successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request"
            ),
            @ApiResponse(
                    responseCode = "409",
                    description = "Email or phone number already exists"
            )
    })
    @PostMapping("/doctors")
    public ResponseEntity<DoctorResponse> createDoctor(

            @Valid
            @RequestBody
            CreateDoctorAccountRequest request

    ) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(
                        administrationService
                                .createDoctor(request)
                );
    }


    // ============================================================
    // CREATE RECEPTIONIST
    // ============================================================

    @Operation(
            summary = "Create receptionist account"
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Receptionist created successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request"
            ),
            @ApiResponse(
                    responseCode = "409",
                    description = "Email or phone number already exists"
            )
    })
    @PostMapping("/receptionists")
    public ResponseEntity<ReceptionistResponse> createReceptionist(

            @Valid
            @RequestBody
            CreateReceptionistRequest request

    ) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(
                        administrationService
                                .createReceptionist(request)
                );
    }


    // ============================================================
    // DELETE RECEPTIONIST
    // ============================================================

    @Operation(
            summary = "Delete receptionist",
            description = """
                    Soft-deletes a receptionist account.

                    The receptionist profile is preserved.
                    The associated user account is changed
                    to INACTIVE.

                    The operation is audited.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Receptionist deleted successfully"
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Receptionist not found"
            )
    })
    @DeleteMapping("/receptionists/{receptionistId}")
    public ResponseEntity<Void> deleteReceptionist(

            @PathVariable
            Long receptionistId

    ) {

        administrationService.deleteReceptionist(
                receptionistId
        );

        return ResponseEntity
                .noContent()
                .build();
    }


    // ============================================================
    // GET ALL ACTIVE USERS
    // ============================================================

    @Operation(
            summary = "Get all active users"
    )
    @GetMapping("/users")
    public ResponseEntity<List<UserResponse>> getAllUsers() {

        return ResponseEntity.ok(
                administrationService.getAllUsers()
        );
    }


    // ============================================================
    // GET ACTIVE USER BY ID
    // ============================================================

    @Operation(
            summary = "Get active user by ID"
    )
    @GetMapping("/users/{id}")
    public ResponseEntity<UserResponse> getUserById(

            @PathVariable
            Long id

    ) {

        return ResponseEntity.ok(
                administrationService.getUserById(id)
        );
    }


    // ============================================================
    // PAGINATED USERS
    // ============================================================

    @Operation(
            summary = "Get active users with pagination and sorting"
    )
    @GetMapping("/users/paged")
    public ResponseEntity<PageResponse<UserResponse>>
    getAllUsersPaged(

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size,

            @RequestParam(defaultValue = "id")
            String sortBy,

            @RequestParam(defaultValue = "asc")
            String sortDirection

    ) {

        return ResponseEntity.ok(
                administrationService.getAllUsersPaged(
                        page,
                        size,
                        sortBy,
                        sortDirection
                )
        );
    }


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Operation(
            summary = "Search and filter users"
    )
    @GetMapping("/users/search")
    public ResponseEntity<PageResponse<UserResponse>>
    searchUsers(

            @RequestParam(required = false)
            String search,

            @RequestParam(required = false)
            Role role,

            @RequestParam(required = false)
            AccountStatus accountStatus,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size,

            @RequestParam(defaultValue = "id")
            String sortBy,

            @RequestParam(defaultValue = "asc")
            String sortDirection

    ) {

        return ResponseEntity.ok(
                administrationService.searchUsers(
                        search,
                        role,
                        accountStatus,
                        page,
                        size,
                        sortBy,
                        sortDirection
                )
        );
    }


    // ============================================================
    // DEACTIVATE USER
    // ============================================================

    @Operation(
            summary = "Deactivate user account"
    )
    @PatchMapping("/users/{id}/deactivate")
    public ResponseEntity<Void> deactivateUser(

            @PathVariable
            Long id

    ) {

        administrationService.deactivateUser(id);

        return ResponseEntity
                .noContent()
                .build();
    }


    // ============================================================
    // REACTIVATE USER
    // ============================================================

    @Operation(
            summary = "Reactivate user account"
    )
    @PatchMapping("/users/{id}/reactivate")
    public ResponseEntity<Void> reactivateUser(

            @PathVariable
            Long id

    ) {

        administrationService.reactivateUser(id);

        return ResponseEntity
                .noContent()
                .build();
    }
}