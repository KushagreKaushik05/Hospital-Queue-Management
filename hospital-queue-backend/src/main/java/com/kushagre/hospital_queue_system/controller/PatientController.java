package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;
import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.patient.PatientResponse;
import com.kushagre.hospital_queue_system.dto.patient.UpdatePatientRequest;
import com.kushagre.hospital_queue_system.entity.enums.BloodGroup;
import com.kushagre.hospital_queue_system.entity.enums.Gender;
import com.kushagre.hospital_queue_system.service.PatientService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(
        name = "Patients",
        description = "Patient profile and management APIs."
)
@SecurityRequirement(
        name = OpenApiConfig.SECURITY_SCHEME_NAME
)
@RestController
@RequestMapping("/api/patients")
@RequiredArgsConstructor
public class PatientController {

    private final PatientService patientService;


    // ============================================================
    // GET MY PROFILE
    // ============================================================

    @Operation(
            summary = "Get my profile",
            description = "Returns the profile of the authenticated patient."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Patient profile retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "401",
                    description = "Authentication required"
            )
    })
    @GetMapping("/me")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<PatientResponse> getMyProfile() {

        return ResponseEntity.ok(
                patientService.getMyProfile()
        );
    }


    // ============================================================
    // UPDATE MY PROFILE
    // ============================================================

    @Operation(
            summary = "Update my profile",
            description = "Updates the profile of the authenticated patient."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Patient profile updated successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid update request"
            )
    })
    @PatchMapping("/me")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<PatientResponse> updateMyProfile(
            @Valid
            @RequestBody
            UpdatePatientRequest request
    ) {

        return ResponseEntity.ok(
                patientService.updateMyProfile(
                        request
                )
        );
    }


    // ============================================================
    // GET PATIENT BY ID
    // ============================================================

    @Operation(
            summary = "Get patient by ID",
            description = "Returns patient information for the given patient ID."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Patient retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Patient not found"
            )
    })
    @GetMapping("/{patientId}")
    @PreAuthorize("hasAnyRole('ADMIN','DOCTOR')")
    public ResponseEntity<PatientResponse> getPatientById(
            @PathVariable Long patientId
    ) {

        return ResponseEntity.ok(
                patientService.getPatientById(
                        patientId
                )
        );
    }


    // ============================================================
    // GET ALL ACTIVE PATIENTS
    // ============================================================

    @Operation(
            summary = "Get all active patients",
            description = "Returns all active patients."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Patients retrieved successfully"
            )
    })
    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN','DOCTOR')")
    public ResponseEntity<List<PatientResponse>> getAllPatients() {

        return ResponseEntity.ok(
                patientService.getAllPatients()
        );
    }


    // ============================================================
    // GET ACTIVE PATIENTS
    // PAGINATION + SEARCH + FILTER
    // ============================================================

    @Operation(
            summary = "Get active patients with pagination, search and filters",
            description = """
                    Returns active patients using pagination,
                    optional text search and optional filters.

                    Page numbering starts from 0.

                    Search checks:
                    - Patient name
                    - Email
                    - Phone number

                    Filters:
                    - Gender
                    - Blood group

                    Examples:

                    /api/patients/paged?page=0&size=10

                    /api/patients/paged?page=0&size=10&search=kushagre

                    /api/patients/paged?page=0&size=10&gender=MALE

                    /api/patients/paged?page=0&size=10&bloodGroup=O_POSITIVE

                    Multiple parameters can be combined.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Patients retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid request parameters"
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
    @GetMapping("/paged")
    @PreAuthorize("hasAnyRole('ADMIN','DOCTOR')")
    public ResponseEntity<PageResponse<PatientResponse>>
    getAllPatientsPaged(

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size,

            @RequestParam(required = false)
            String search,

            @RequestParam(required = false)
            Gender gender,

            @RequestParam(required = false)
            BloodGroup bloodGroup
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

        return ResponseEntity.ok(
                patientService.getAllPatientsPaged(
                        page,
                        size,
                        search,
                        gender,
                        bloodGroup
                )
        );
    }


    // ============================================================
    // DELETE MY ACCOUNT
    // ============================================================

    @Operation(
            summary = "Delete my account",
            description = """
                    Deactivates the authenticated patient's account.

                    The account is soft deleted and retained
                    for audit and historical purposes.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Patient account deactivated successfully"
            )
    })
    @DeleteMapping("/me")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<Void> deleteMyAccount() {

        patientService.deleteMyAccount();

        return ResponseEntity
                .noContent()
                .build();
    }


    // ============================================================
    // DELETE PATIENT - ADMIN
    // ============================================================

    @Operation(
            summary = "Delete patient",
            description = """
                    Deactivates a patient account.

                    This operation is restricted to administrators.
                    The account is soft deleted rather than physically
                    removed from the database.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Patient account deactivated successfully"
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Patient not found"
            )
    })
    @DeleteMapping("/{patientId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deletePatient(
            @PathVariable Long patientId
    ) {

        patientService.deletePatient(
                patientId
        );

        return ResponseEntity
                .noContent()
                .build();
    }
}