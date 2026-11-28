package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;
import com.kushagre.hospital_queue_system.dto.schedule.CreateDoctorLeaveRequest;
import com.kushagre.hospital_queue_system.dto.schedule.DoctorLeaveResponse;
import com.kushagre.hospital_queue_system.dto.schedule.UpdateDoctorLeaveRequest;
import com.kushagre.hospital_queue_system.service.DoctorLeaveService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@Tag(
        name = "Doctor Leaves",
        description = "APIs for doctors to manage their leave requests."
)
@SecurityRequirement(name = OpenApiConfig.SECURITY_SCHEME_NAME)
@RestController
@RequestMapping("/api/doctors/leaves")
@RequiredArgsConstructor
@PreAuthorize("hasRole('DOCTOR')")
public class DoctorLeaveController {

    private final DoctorLeaveService doctorLeaveService;

    @Operation(
            summary = "Create leave",
            description = """
                    Creates a leave request for the authenticated doctor.

                    Business validations include:

                    • Leave date must be valid
                    • Leave should not already exist
                    • Existing appointments are validated
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Leave created successfully"),
            @ApiResponse(responseCode = "400", description = "Invalid leave request"),
            @ApiResponse(responseCode = "401", description = "Authentication required"),
            @ApiResponse(responseCode = "409", description = "Leave already exists")
    })
    @PostMapping
    public ResponseEntity<DoctorLeaveResponse> createLeave(
            @Valid @RequestBody CreateDoctorLeaveRequest request
    ) {

        DoctorLeaveResponse response =
                doctorLeaveService.createLeave(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @Operation(
            summary = "Update leave",
            description = """
                    Updates an existing leave request
                    for the specified date.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Leave updated successfully"),
            @ApiResponse(responseCode = "400", description = "Invalid update request"),
            @ApiResponse(responseCode = "404", description = "Leave not found")
    })
    @PatchMapping("/{leaveDate}")
    public ResponseEntity<DoctorLeaveResponse> updateLeave(

            @PathVariable
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate leaveDate,

            @Valid @RequestBody UpdateDoctorLeaveRequest request
    ) {

        return ResponseEntity.ok(
                doctorLeaveService.updateLeave(
                        leaveDate,
                        request
                )
        );
    }

    @Operation(
            summary = "Get leave by date",
            description = """
                    Returns the leave details
                    for the specified date.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Leave retrieved successfully"),
            @ApiResponse(responseCode = "404", description = "Leave not found")
    })
    @GetMapping("/{leaveDate}")
    public ResponseEntity<DoctorLeaveResponse> getLeave(

            @PathVariable
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate leaveDate
    ) {

        return ResponseEntity.ok(
                doctorLeaveService.getLeave(leaveDate)
        );
    }

    @Operation(
            summary = "Get all leaves",
            description = """
                    Returns all leave requests
                    submitted by the authenticated doctor.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Leaves retrieved successfully")
    })
    @GetMapping
    public ResponseEntity<List<DoctorLeaveResponse>> getMyLeaves() {

        return ResponseEntity.ok(
                doctorLeaveService.getMyLeaves()
        );
    }

    @Operation(
            summary = "Delete leave",
            description = """
                    Deletes a leave request
                    for the specified date.

                    Future appointments may become
                    available again after deletion.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "204", description = "Leave deleted successfully"),
            @ApiResponse(responseCode = "404", description = "Leave not found")
    })
    @DeleteMapping("/{leaveDate}")
    public ResponseEntity<Void> deleteLeave(

            @PathVariable
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate leaveDate
    ) {

        doctorLeaveService.deleteLeave(leaveDate);

        return ResponseEntity.noContent().build();
    }

}