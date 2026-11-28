package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;
import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.dto.appointments.CancelAppointmentRequest;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.service.ReceptionAppointmentService;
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
        name = "Reception Appointments",
        description = "APIs for receptionists to manage patient appointments and queue workflow."
)
@SecurityRequirement(name = OpenApiConfig.SECURITY_SCHEME_NAME)
@RestController
@RequestMapping("/api/reception/appointments")
@RequiredArgsConstructor
@PreAuthorize("hasRole('RECEPTIONIST')")
public class ReceptionAppointmentController {

    private final ReceptionAppointmentService receptionAppointmentService;

    @Operation(
            summary = "Check in patient",
            description = """
                    Checks in a patient after arrival.

                    Business rules:

                    • Appointment must exist
                    • Appointment must be confirmed
                    • Appointment status changes to CHECKED_IN
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Patient checked in successfully"),
            @ApiResponse(responseCode = "401", description = "Authentication required"),
            @ApiResponse(responseCode = "403", description = "Access denied"),
            @ApiResponse(responseCode = "404", description = "Appointment not found"),
            @ApiResponse(responseCode = "409", description = "Invalid appointment workflow transition")
    })
    @PutMapping("/{appointmentNumber}/check-in")
    public ResponseEntity<AppointmentResponse> checkIn(
            @PathVariable String appointmentNumber
    ) {

        return ResponseEntity.ok(
                receptionAppointmentService.checkInAppointment(
                        appointmentNumber
                )
        );
    }

    @Operation(
            summary = "Move patient to waiting queue",
            description = """
                    Moves a checked-in patient to the waiting queue.

                    Only checked-in appointments
                    can be moved to the waiting queue.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Patient moved to waiting queue successfully"),
            @ApiResponse(responseCode = "401", description = "Authentication required"),
            @ApiResponse(responseCode = "403", description = "Access denied"),
            @ApiResponse(responseCode = "404", description = "Appointment not found"),
            @ApiResponse(responseCode = "409", description = "Invalid appointment workflow transition")
    })
    @PutMapping("/{appointmentNumber}/waiting")
    public ResponseEntity<AppointmentResponse> moveToWaiting(
            @PathVariable String appointmentNumber
    ) {

        return ResponseEntity.ok(
                receptionAppointmentService.moveToWaiting(
                        appointmentNumber
                )
        );
    }

    @Operation(
            summary = "Mark patient as no-show",
            description = """
                    Marks an appointment as NO_SHOW
                    when the patient fails to arrive.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Appointment marked as no-show"),
            @ApiResponse(responseCode = "401", description = "Authentication required"),
            @ApiResponse(responseCode = "403", description = "Access denied"),
            @ApiResponse(responseCode = "404", description = "Appointment not found"),
            @ApiResponse(responseCode = "409", description = "Invalid appointment workflow transition")
    })
    @PutMapping("/{appointmentNumber}/no-show")
    public ResponseEntity<AppointmentResponse> markNoShow(
            @PathVariable String appointmentNumber
    ) {

        return ResponseEntity.ok(
                receptionAppointmentService.markNoShow(
                        appointmentNumber
                )
        );
    }

    @Operation(
            summary = "Get today's appointments",
            description = "Returns all appointments scheduled for the current day."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Appointments retrieved successfully")
    })
    @GetMapping("/today")
    public ResponseEntity<List<AppointmentResponse>> getTodayAppointments() {

        return ResponseEntity.ok(
                receptionAppointmentService.getTodayAppointments()
        );
    }

    @Operation(
            summary = "Get waiting appointments",
            description = """
                    Returns all appointments currently
                    waiting for doctor consultation.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Waiting appointments retrieved successfully")
    })
    @GetMapping("/waiting")
    public ResponseEntity<List<AppointmentResponse>> getWaitingAppointments() {

        return ResponseEntity.ok(
                receptionAppointmentService.getWaitingAppointments()
        );
    }

    @Operation(
            summary = "Get appointments by status",
            description = """
                    Returns appointments filtered
                    by appointment status.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Appointments retrieved successfully")
    })
    @GetMapping("/status/{status}")
    public ResponseEntity<List<AppointmentResponse>> getAppointmentsByStatus(
            @PathVariable AppointmentStatus status
    ) {

        return ResponseEntity.ok(
                receptionAppointmentService.getAppointmentsByStatus(
                        status
                )
        );
    }

    @Operation(
            summary = "Cancel appointment",
            description = """
                    Cancels an appointment on behalf of a patient.

                    Receptionists can cancel appointments
                    according to hospital business rules.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Appointment cancelled successfully"),
            @ApiResponse(responseCode = "400", description = "Appointment cannot be cancelled"),
            @ApiResponse(responseCode = "401", description = "Authentication required"),
            @ApiResponse(responseCode = "403", description = "Access denied"),
            @ApiResponse(responseCode = "404", description = "Appointment not found"),
            @ApiResponse(responseCode = "409", description = "Invalid appointment workflow transition")
    })
    @PutMapping("/{appointmentNumber}/cancel")
    public ResponseEntity<AppointmentResponse> cancelAppointment(
            @PathVariable String appointmentNumber,
            @Valid @RequestBody CancelAppointmentRequest request
    ) {

        return ResponseEntity.ok(
                receptionAppointmentService.cancelAppointment(
                        appointmentNumber,
                        request
                )
        );
    }
}