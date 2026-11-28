package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.dto.schedule.CreateDoctorScheduleRequest;
import com.kushagre.hospital_queue_system.dto.schedule.DoctorScheduleResponse;
import com.kushagre.hospital_queue_system.dto.schedule.UpdateDoctorScheduleRequest;
import com.kushagre.hospital_queue_system.service.DoctorScheduleService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.access.prepost.PreAuthorize;

import org.springframework.web.bind.annotation.*;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/doctors/me/schedules")
@RequiredArgsConstructor
@PreAuthorize("hasRole('DOCTOR')")
public class DoctorScheduleController {

    private final DoctorScheduleService doctorScheduleService;


    // ============================================================
    // GET EFFECTIVE WEEK SCHEDULE
    // ============================================================

    @Operation(
            summary = "Get effective schedules",
            description = """
                    Returns the schedules that are effective for the
                    week containing the requested date.

                    For each day of the week, the system selects the
                    latest schedule whose effective-from date is less
                    than or equal to that calendar date.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Schedules retrieved successfully"
            )
    })
    @GetMapping
    public ResponseEntity<List<DoctorScheduleResponse>> getMySchedules(
            @RequestParam(required = false) LocalDate date
    ) {

        LocalDate targetDate =
                date != null
                        ? date
                        : LocalDate.now();

        return ResponseEntity.ok(
                doctorScheduleService.getMySchedules(
                        targetDate
                )
        );
    }


    // ============================================================
    // GET EFFECTIVE SCHEDULE FOR SPECIFIC DAY
    // ============================================================

    @Operation(
            summary = "Get effective schedule",
            description = """
                    Returns the schedule effective for the requested
                    day-of-week and calendar date.
                    """
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "200",
                    description = "Schedule retrieved successfully"
            ),
            @ApiResponse(
                    responseCode = "404",
                    description = "Schedule not found"
            )
    })
    @GetMapping("/{dayOfWeek}")
    public ResponseEntity<DoctorScheduleResponse> getSchedule(
            @PathVariable DayOfWeek dayOfWeek,
            @RequestParam(required = false) LocalDate date
    ) {

        return ResponseEntity.ok(
                doctorScheduleService.getSchedule(
                        dayOfWeek,
                        date
                )
        );
    }


    // ============================================================
    // CREATE
    // ============================================================

    @Operation(
            summary = "Create doctor schedule",
            description = "Creates a schedule effective from a specific date."
    )
    @ApiResponses({
            @ApiResponse(
                    responseCode = "201",
                    description = "Schedule created successfully"
            ),
            @ApiResponse(
                    responseCode = "409",
                    description = "Schedule already exists"
            )
    })
    @PostMapping
    public ResponseEntity<DoctorScheduleResponse> createSchedule(
            @Valid @RequestBody CreateDoctorScheduleRequest request
    ) {

        DoctorScheduleResponse response =
                doctorScheduleService.createSchedule(
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    // ============================================================
    // UPDATE
    // ============================================================

    @Operation(
            summary = "Update doctor schedule",
            description = "Updates the schedule effective from the specified date."
    )
    @PutMapping("/{dayOfWeek}")
    public ResponseEntity<DoctorScheduleResponse> updateSchedule(
            @PathVariable DayOfWeek dayOfWeek,
            @RequestParam(required = false) LocalDate effectiveFrom,
            @Valid @RequestBody UpdateDoctorScheduleRequest request
    ) {

        return ResponseEntity.ok(
                doctorScheduleService.updateSchedule(
                        dayOfWeek,
                        effectiveFrom,
                        request
                )
        );
    }


    // ============================================================
    // DELETE
    // ============================================================

    @Operation(
            summary = "Delete doctor schedule"
    )
    @DeleteMapping("/{dayOfWeek}")
    public ResponseEntity<Void> deleteSchedule(
            @PathVariable DayOfWeek dayOfWeek,
            @RequestParam(required = false) LocalDate effectiveFrom
    ) {

        doctorScheduleService.deleteSchedule(
                dayOfWeek,
                effectiveFrom
        );

        return ResponseEntity.noContent().build();
    }
}