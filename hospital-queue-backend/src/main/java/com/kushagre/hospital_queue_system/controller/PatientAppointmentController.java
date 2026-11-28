package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;
import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.dto.appointments.BookAppointmentRequest;
import com.kushagre.hospital_queue_system.dto.appointments.CancelAppointmentRequest;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.service.PatientAppointmentService;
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
        name = "Patient Appointments",
        description = "APIs for patients to book, view, and manage their appointments."
)
@SecurityRequirement(name = OpenApiConfig.SECURITY_SCHEME_NAME)
@RestController
@RequestMapping("/api/patient/appointments")
@RequiredArgsConstructor
@PreAuthorize("hasRole('PATIENT')")
public class PatientAppointmentController {

    private final PatientAppointmentService patientAppointmentService;

    @Operation(
            summary = "Book an appointment",
            description = """
                    Books a new appointment for the authenticated patient.

                    Business validations:

                    • Doctor exists
                    • Doctor account is active
                    • Patient account is active
                    • Doctor has a valid working schedule
                    • Doctor is not on leave
                    • Selected slot is available
                    • Appointment date is valid
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "201", description = "Appointment booked successfully"),
            @ApiResponse(responseCode = "400", description = "Invalid appointment request"),
            @ApiResponse(responseCode = "401", description = "Authentication required"),
            @ApiResponse(responseCode = "403", description = "Access denied"),
            @ApiResponse(responseCode = "404", description = "Doctor not found"),
            @ApiResponse(responseCode = "409", description = "Selected slot is unavailable")
    })
    @PostMapping
    public ResponseEntity<AppointmentResponse> book(
            @Valid @RequestBody BookAppointmentRequest request
    ) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(
                        patientAppointmentService.bookAppointment(request)
                );
    }

    @Operation(
            summary = "Get my appointments",
            description = """
                    Returns all appointments belonging to the authenticated patient.

                    Results may optionally be filtered by appointment status.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Appointments retrieved successfully"),
            @ApiResponse(responseCode = "401", description = "Authentication required")
    })
    @GetMapping
    public ResponseEntity<List<AppointmentResponse>> getMyAppointments(
            @RequestParam(required = false)
            AppointmentStatus status
    ) {

        if (status == null) {
            return ResponseEntity.ok(
                    patientAppointmentService.getMyAppointments()
            );
        }

        return ResponseEntity.ok(
                patientAppointmentService.getMyAppointmentsByStatus(status)
        );
    }

    @Operation(
            summary = "Get appointment details",
            description = "Returns complete details of an appointment using its appointment number."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Appointment retrieved successfully"),
            @ApiResponse(responseCode = "401", description = "Authentication required"),
            @ApiResponse(responseCode = "404", description = "Appointment not found")
    })
    @GetMapping("/{appointmentNumber}")
    public ResponseEntity<AppointmentResponse> getAppointment(
            @PathVariable String appointmentNumber
    ) {

        return ResponseEntity.ok(
                patientAppointmentService.getAppointment(
                        appointmentNumber
                )
        );
    }

    @Operation(
            summary = "Cancel appointment",
            description = """
                    Cancels an existing appointment.

                    Cancellation is permitted only if
                    the appointment satisfies the business workflow rules.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Appointment cancelled successfully"),
            @ApiResponse(responseCode = "400", description = "Appointment cannot be cancelled"),
            @ApiResponse(responseCode = "401", description = "Authentication required"),
            @ApiResponse(responseCode = "404", description = "Appointment not found"),
            @ApiResponse(responseCode = "409", description = "Invalid appointment workflow transition")
    })
    @PutMapping("/{appointmentNumber}/cancel")
    public ResponseEntity<AppointmentResponse> cancelAppointment(
            @PathVariable String appointmentNumber,
            @Valid @RequestBody CancelAppointmentRequest request
    ) {

        return ResponseEntity.ok(
                patientAppointmentService.cancelAppointment(
                        appointmentNumber,
                        request
                )
        );
    }

}