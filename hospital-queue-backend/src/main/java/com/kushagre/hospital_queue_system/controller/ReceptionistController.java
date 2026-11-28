package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;

import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.receptionist.ReceptionistResponse;

import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;

import com.kushagre.hospital_queue_system.service.ReceptionistService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(
        name = "Receptionists",
        description = "Receptionist profile and management APIs."
)
@SecurityRequirement(
        name = OpenApiConfig.SECURITY_SCHEME_NAME
)
@RestController
@RequestMapping("/api/receptionists")
@RequiredArgsConstructor
public class ReceptionistController {

    private final ReceptionistService receptionistService;


    // ============================================================
    // GET MY PROFILE
    // ============================================================

    @Operation(
            summary = "Get my profile",
            description = "Returns the profile of the authenticated receptionist."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Receptionist profile retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "401",
                    description = "Authentication required"
            ),
            @ApiResponse(
                    responseCode = "403",
                    description = "Access denied"
            )
    })
    @GetMapping("/me")
    @PreAuthorize("hasRole('RECEPTIONIST')")
    public ResponseEntity<ReceptionistResponse>
    getMyProfile() {

        return ResponseEntity.ok(
                receptionistService
                        .getCurrentReceptionist()
        );
    }


    // ============================================================
    // DELETE MY ACCOUNT
    // ============================================================

    @Operation(
            summary = "Delete my account",
            description = """
                    Deactivates the authenticated receptionist account.

                    This is a soft delete.
                    The account remains in the database
                    for audit and historical purposes.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Receptionist account deactivated successfully"
            ),
            @ApiResponse(
                    responseCode = "401",
                    description = "Authentication required"
            ),
            @ApiResponse(
                    responseCode = "403",
                    description = "Access denied"
            )
    })
    @DeleteMapping("/me")
    @PreAuthorize("hasRole('RECEPTIONIST')")
    public ResponseEntity<Void>
    deleteMyAccount() {

        receptionistService.deleteMyAccount();

        return ResponseEntity
                .noContent()
                .build();
    }


    // ============================================================
    // GET RECEPTIONIST BY ID
    // ============================================================

    @Operation(
            summary = "Get receptionist by ID",
            description = "Returns receptionist information for the given ID."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Receptionist retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Receptionist not found"
            )
    })
    @GetMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ReceptionistResponse>
    getReceptionist(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                receptionistService
                        .getReceptionist(id)
        );
    }


    // ============================================================
    // GET ALL ACTIVE RECEPTIONISTS
    // ============================================================

    @Operation(
            summary = "Get all active receptionists",
            description = "Returns all active receptionists."
    )
    @ApiResponse(
            responseCode = "200",
            description = "Receptionists retrieved successfully"
    )
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ReceptionistResponse>>
    getAllReceptionists() {

        return ResponseEntity.ok(
                receptionistService
                        .getAllReceptionists()
        );
    }


    // ============================================================
    // PAGINATED RECEPTIONISTS
    // ============================================================

    @Operation(
            summary = "Get active receptionists with pagination",
            description = """
                    Returns active receptionists using pagination.

                    Page numbering starts from 0.
                    Page size must be between 1 and 100.

                    Example:
                    /api/receptionists/paged?page=0&size=10
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Receptionists retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid pagination parameters"
            )
    })
    @GetMapping("/paged")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<PageResponse<ReceptionistResponse>>
    getAllReceptionistsPaged(

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size
    ) {

        validatePagination(
                page,
                size
        );

        return ResponseEntity.ok(
                receptionistService
                        .getAllReceptionistsPaged(
                                page,
                                size
                        )
        );
    }


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Operation(
            summary = "Search and filter receptionists",
            description = """
                    Searches and filters receptionists.

                    Supported search fields:
                    • Full name
                    • Email
                    • Phone
                    • Employee ID
                    • Department
                    • Counter number

                    Supported filters:
                    • Department
                    • Counter number
                    • Account status

                    Example:

                    /api/receptionists/search
                    ?search=john
                    &department=RECEPTION
                    &counterNumber=1
                    &accountStatus=ACTIVE
                    &page=0
                    &size=10
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Receptionists retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request parameters"
            )
    })
    @GetMapping("/search")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<PageResponse<ReceptionistResponse>>
    searchReceptionists(

            @RequestParam(required = false)
            String search,

            @RequestParam(required = false)
            String department,

            @RequestParam(required = false)
            String counterNumber,

            @RequestParam(required = false)
            AccountStatus accountStatus,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size
    ) {

        validatePagination(
                page,
                size
        );

        return ResponseEntity.ok(
                receptionistService.searchReceptionists(
                        search,
                        department,
                        counterNumber,
                        accountStatus,
                        page,
                        size
                )
        );
    }


    // ============================================================
    // DELETE / DEACTIVATE RECEPTIONIST
    // ============================================================

    @Operation(
            summary = "Delete receptionist",
            description = """
                    Deactivates a receptionist account.

                    This is a soft delete.
                    The user account status becomes INACTIVE.
                    The receptionist record is retained for
                    audit and historical purposes.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Receptionist deactivated successfully"
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Receptionist not found"
            )
    })
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void>
    deleteReceptionist(
            @PathVariable Long id
    ) {

        receptionistService.deleteReceptionist(
                id
        );

        return ResponseEntity
                .noContent()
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
}