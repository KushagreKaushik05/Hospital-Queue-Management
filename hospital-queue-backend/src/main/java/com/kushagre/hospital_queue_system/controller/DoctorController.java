package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;
import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.doctor.DoctorResponse;
import com.kushagre.hospital_queue_system.dto.doctor.UpdateDoctorRequest;
import com.kushagre.hospital_queue_system.entity.enums.Department;
import com.kushagre.hospital_queue_system.entity.enums.Specialization;
import com.kushagre.hospital_queue_system.service.DoctorService;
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
        name = "Doctors",
        description = "Doctor profile, search, filtering and management APIs."
)
@SecurityRequirement(
        name = OpenApiConfig.SECURITY_SCHEME_NAME
)
@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
public class DoctorController {

    private final DoctorService doctorService;


    // ============================================================
    // GET MY PROFILE
    // ============================================================

    @Operation(
            summary = "Get my profile",
            description = """
                    Returns the profile of the
                    currently authenticated doctor.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Doctor profile retrieved successfully"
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
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<DoctorResponse> getMyProfile() {

        return ResponseEntity.ok(
                doctorService.getMyProfile()
        );
    }


    // ============================================================
    // UPDATE MY PROFILE
    // ============================================================

    @Operation(
            summary = "Update my profile",
            description = """
                    Updates the profile of the
                    currently authenticated doctor.

                    Doctors can update only the
                    editable profile information.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Doctor profile updated successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid update request"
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
    @PatchMapping("/me")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<DoctorResponse> updateMyProfile(
            @Valid @RequestBody
            UpdateDoctorRequest request
    ) {

        return ResponseEntity.ok(
                doctorService.updateMyProfile(
                        request
                )
        );
    }


    // ============================================================
    // GET DOCTOR BY ID
    // ============================================================

    @Operation(
            summary = "Get doctor by ID",
            description = """
                    Retrieves an active doctor's profile
                    using the doctor ID.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Doctor retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Doctor not found"
            )
    })
    @GetMapping("/{id}")
    @PreAuthorize(
            "hasAnyRole('ADMIN','DOCTOR','PATIENT')"
    )
    public ResponseEntity<DoctorResponse> getDoctorById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                doctorService.getDoctorById(
                        id
                )
        );
    }


    // ============================================================
    // GET ALL ACTIVE DOCTORS
    // ============================================================

    @Operation(
            summary = "Get all doctors",
            description = """
                    Returns all active doctors
                    available in the hospital.

                    This endpoint is preserved for
                    backward compatibility.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Doctors retrieved successfully"
            )
    })
    @GetMapping
    @PreAuthorize(
            "hasAnyRole('ADMIN','DOCTOR','PATIENT')"
    )
    public ResponseEntity<List<DoctorResponse>> getAllDoctors() {

        return ResponseEntity.ok(
                doctorService.getAllDoctors()
        );
    }


    // ============================================================
    // GET PAGINATED ACTIVE DOCTORS
    // ============================================================

    @Operation(
            summary = "Get active doctors with pagination",
            description = """
                    Returns active doctors using pagination.

                    Page numbering starts from 0.

                    Example:
                    /api/doctors/paged?page=0&size=10
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Doctors retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid pagination parameters"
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
    @PreAuthorize(
            "hasAnyRole('ADMIN','DOCTOR','PATIENT')"
    )
    public ResponseEntity<PageResponse<DoctorResponse>>
    getAllDoctorsPaged(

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
                doctorService.getAllDoctorsPaged(
                        page,
                        size
                )
        );
    }


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Operation(
            summary = "Search and filter doctors",
            description = """
                    Searches active doctors and supports
                    optional filtering by department and
                    specialization.

                    Search matches:

                    • Doctor name
                    • Employee ID
                    • Qualification

                    All filters can be combined.

                    Page numbering starts from 0.

                    Examples:

                    /api/doctors/search?search=cardio

                    /api/doctors/search?department=CARDIOLOGY

                    /api/doctors/search?specialization=CARDIOLOGIST

                    /api/doctors/search?search=John
                    &department=CARDIOLOGY
                    &page=0
                    &size=10
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Doctors retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid search, filter or pagination parameters"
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
    @GetMapping("/search")
    @PreAuthorize(
            "hasAnyRole('ADMIN','DOCTOR','PATIENT')"
    )
    public ResponseEntity<PageResponse<DoctorResponse>>
    searchDoctors(

            @RequestParam(required = false)
            String search,

            @RequestParam(required = false)
            Department department,

            @RequestParam(required = false)
            Specialization specialization,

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
                doctorService.searchDoctors(
                        search,
                        department,
                        specialization,
                        page,
                        size
                )
        );
    }


    // ============================================================
    // GET DOCTORS BY DEPARTMENT
    // ============================================================

    @Operation(
            summary = "Get doctors by department",
            description = """
                    Returns doctors belonging to the
                    specified department.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Doctors retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid department supplied"
            )
    })
    @GetMapping("/department/{department}")
    @PreAuthorize(
            "hasAnyRole('ADMIN','DOCTOR','PATIENT')"
    )
    public ResponseEntity<List<DoctorResponse>>
    getDoctorsByDepartment(
            @PathVariable Department department
    ) {

        return ResponseEntity.ok(
                doctorService.getDoctorsByDepartment(
                        department
                )
        );
    }


    // ============================================================
    // GET DOCTORS BY SPECIALIZATION
    // ============================================================

    @Operation(
            summary = "Get doctors by specialization",
            description = """
                    Returns doctors having the specified
                    medical specialization.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Doctors retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid specialization supplied"
            )
    })
    @GetMapping("/specialization/{specialization}")
    @PreAuthorize(
            "hasAnyRole('ADMIN','DOCTOR','PATIENT')"
    )
    public ResponseEntity<List<DoctorResponse>>
    getDoctorsBySpecialization(
            @PathVariable Specialization specialization
    ) {

        return ResponseEntity.ok(
                doctorService.getDoctorsBySpecialization(
                        specialization
                )
        );
    }


    // ============================================================
    // DELETE / DEACTIVATE DOCTOR
    // ============================================================

    @Operation(
            summary = "Deactivate doctor",
            description = """
                    Deactivates the doctor's associated
                    user account.

                    Existing appointments are preserved.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "204",
                    description = "Doctor deactivated successfully"
            ),
            @ApiResponse(
                    responseCode = "401",
                    description = "Authentication required"
            ),
            @ApiResponse(
                    responseCode = "403",
                    description = "Access denied"
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Doctor not found"
            )
    })
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> deleteDoctor(
            @PathVariable Long id
    ) {

        doctorService.deleteDoctor(
                id
        );

        return ResponseEntity
                .status(HttpStatus.NO_CONTENT)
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