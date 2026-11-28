package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;
import com.kushagre.hospital_queue_system.dto.appointments.QueueResponse;
import com.kushagre.hospital_queue_system.service.QueueService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@Tag(
        name = "Queue Management",
        description = "APIs for viewing and managing appointment queues."
)
@SecurityRequirement(name = OpenApiConfig.SECURITY_SCHEME_NAME)
@RestController
@RequestMapping("/api/queue")
@RequiredArgsConstructor
public class QueueController {

    private final QueueService queueService;

    @Operation(
            summary = "Get doctor's queue",
            description = """
                    Returns the consultation queue for the
                    authenticated doctor.

                    If a date is provided, the queue for that
                    specific day is returned.
                    Otherwise today's queue is returned.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Queue retrieved successfully"),
            @ApiResponse(responseCode = "401", description = "Authentication required"),
            @ApiResponse(responseCode = "403", description = "Access denied")
    })
    @GetMapping("/doctor")
    @PreAuthorize("hasRole('DOCTOR')")
    public ResponseEntity<List<QueueResponse>> getDoctorQueue(

            @RequestParam(required = false)
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate date
    ) {

        return ResponseEntity.ok(
                queueService.getDoctorQueue(date)
        );
    }

    @Operation(
            summary = "Get my queue position",
            description = """
                    Returns the queue position of the
                    authenticated patient for their
                    active appointment.

                    The response includes queue number,
                    estimated waiting position and
                    appointment details.
                    """
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Queue position retrieved successfully"),
            @ApiResponse(responseCode = "404", description = "No active queue entry found"),
            @ApiResponse(responseCode = "401", description = "Authentication required")
    })
    @GetMapping("/my")
    @PreAuthorize("hasRole('PATIENT')")
    public ResponseEntity<QueueResponse> getMyQueuePosition() {

        return ResponseEntity.ok(
                queueService.getMyQueuePosition()
        );
    }

}