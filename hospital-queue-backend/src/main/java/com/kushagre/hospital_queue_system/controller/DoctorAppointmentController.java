package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;
import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.dto.appointments.CompleteAppointmentRequest;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.service.DoctorAppointmentService;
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

import java.time.LocalDate;
import java.util.List;

@Tag(
        name = "Doctor Appointments",
        description = "APIs for doctors to manage and complete their appointments."
)
@SecurityRequirement(name = OpenApiConfig.SECURITY_SCHEME_NAME)
@RestController
@RequestMapping("/api/doctors/appointments")
@RequiredArgsConstructor
@PreAuthorize("hasRole('DOCTOR')")
public class DoctorAppointmentController {

    private final DoctorAppointmentService doctorAppointmentService;


    // ============================================================
    // START CONSULTATION
    // ============================================================

    @Operation(
            summary = "Start consultation",
            description = """
                    Starts consultation for an appointment.

                    Business rules:

                    • Appointment must exist
                    • Appointment must be scheduled for today
                    • Appointment must be WAITING
                    • Only the assigned doctor can start consultation
                    • Status changes to IN_CONSULTATION
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Consultation started successfully"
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
                    description = "Appointment not found"
            ),
            @ApiResponse(
                    responseCode = "409",
                    description = "Invalid appointment workflow transition"
            )
    })
    @PutMapping("/{appointmentNumber}/start")
    public ResponseEntity<AppointmentResponse> startConsultation(
            @PathVariable String appointmentNumber
    ) {

        return ResponseEntity.ok(
                doctorAppointmentService.startConsultation(
                        appointmentNumber
                )
        );
    }


    // ============================================================
    // COMPLETE CONSULTATION
    // ============================================================

    @Operation(
            summary = "Complete consultation",
            description = """
                    Completes an appointment after consultation.

                    Business rules:

                    • Appointment must exist
                    • Appointment must be scheduled for today
                    • Appointment must be IN_CONSULTATION
                    • Only the assigned doctor can complete it
                    • Doctor notes are stored
                    • Status changes to COMPLETED
                    • Queue automatically advances to the next patient
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Appointment completed successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid completion request"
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
                    description = "Appointment not found"
            ),
            @ApiResponse(
                    responseCode = "409",
                    description = "Invalid appointment workflow transition"
            )
    })
    @PutMapping("/{appointmentNumber}/complete")
    public ResponseEntity<AppointmentResponse> completeAppointment(
            @PathVariable String appointmentNumber,
            @Valid @RequestBody CompleteAppointmentRequest request
    ) {

        return ResponseEntity.ok(
                doctorAppointmentService.completeAppointment(
                        appointmentNumber,
                        request
                )
        );
    }


    // ============================================================
    // GET DOCTOR APPOINTMENTS
    // ============================================================

    @Operation(
            summary = "Get doctor's appointments",
            description = """
                    Returns all appointments assigned to
                    the authenticated doctor.

                    Results may optionally be filtered by date.
                    If no date is provided, today's appointments
                    are returned.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Appointments retrieved successfully"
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
    @GetMapping
    public ResponseEntity<List<AppointmentResponse>> getDoctorAppointments(
            @RequestParam(required = false)
            LocalDate date
    ) {

        return ResponseEntity.ok(
                doctorAppointmentService.getDoctorAppointments(
                        date
                )
        );
    }


    // ============================================================
    // GET BY STATUS
    // ============================================================

    @Operation(
            summary = "Get appointments by status",
            description = """
                    Returns appointments assigned to the
                    authenticated doctor filtered by status.

                    Supported statuses:

                    BOOKED
                    CHECKED_IN
                    WAITING
                    IN_CONSULTATION
                    COMPLETED
                    CANCELLED
                    NO_SHOW
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Appointments retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid appointment status"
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
    @GetMapping("/status/{status}")
    public ResponseEntity<List<AppointmentResponse>>
    getDoctorAppointmentsByStatus(
            @PathVariable AppointmentStatus status
    ) {

        return ResponseEntity.ok(
                doctorAppointmentService
                        .getDoctorAppointmentsByStatus(
                                status
                        )
        );
    }


    // ============================================================
    // GET ALL
    // ============================================================

    @Operation(
            summary = "Get all doctor's appointments",
            description = """
                    Returns all appointments assigned to
                    the authenticated doctor.

                    Appointments are ordered by appointment
                    date and appointment time.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Appointments retrieved successfully"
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
    @GetMapping("/all")
    public ResponseEntity<List<AppointmentResponse>> getAllAppointments() {

        return ResponseEntity.ok(
                doctorAppointmentService.getAllAppointments()
        );
    }
}