package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;
import com.kushagre.hospital_queue_system.dto.schedule.AvailableSlotResponse;
import com.kushagre.hospital_queue_system.service.SlotService;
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
        name = "Doctor Slots",
        description = "APIs for retrieving available appointment slots for doctors."
)
@SecurityRequirement(name = OpenApiConfig.SECURITY_SCHEME_NAME)
@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
public class SlotController {

    private final SlotService slotService;

    @Operation(
            summary = "Get available appointment slots",
            description = """
                    Returns all available appointment slots
                    for the specified doctor on the given date.

                    The available slots are generated after validating:

                    • Doctor exists
                    • Doctor has a working schedule
                    • Doctor is not on leave
                    • Working hours
                    • Already booked appointments

                    Only bookable slots are returned.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Available slots retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "400",
                    description = "Invalid appointment date"
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Doctor not found"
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
    @GetMapping("/{doctorId}/available-slots")
    @PreAuthorize("hasAnyRole('ADMIN','DOCTOR','PATIENT')")
    public ResponseEntity<List<AvailableSlotResponse>> getAvailableSlots(

            @PathVariable Long doctorId,

            @RequestParam
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
            LocalDate appointmentDate
    ) {

        return ResponseEntity.ok(
                slotService.getAvailableSlots(
                        doctorId,
                        appointmentDate
                )
        );
    }

}