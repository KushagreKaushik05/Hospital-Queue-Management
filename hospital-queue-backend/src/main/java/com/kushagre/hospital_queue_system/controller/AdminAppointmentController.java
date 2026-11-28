package com.kushagre.hospital_queue_system.controller;

import com.kushagre.hospital_queue_system.config.OpenApiConfig;
import com.kushagre.hospital_queue_system.dto.admin.AdminAppointmentResponse;
import com.kushagre.hospital_queue_system.dto.admin.AppointmentStatisticsResponse;
import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.service.AdminAppointmentService;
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
        name = "Administration - Appointments",
        description = "Administrative APIs for monitoring, searching, filtering and reporting appointments."
)
@SecurityRequirement(
        name = OpenApiConfig.SECURITY_SCHEME_NAME
)
@RestController
@RequestMapping("/api/admin/appointments")
@RequiredArgsConstructor
@PreAuthorize("hasRole('ADMIN')")
public class AdminAppointmentController {

    private final AdminAppointmentService adminAppointmentService;


    // ============================================================
    // EXISTING - GET ALL
    // ============================================================

    @Operation(
            summary = "Get all appointments"
    )
    @GetMapping
    public ResponseEntity<List<AdminAppointmentResponse>>
    getAllAppointments() {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getAllAppointments()
        );
    }


    // ============================================================
    // EXISTING - GET BY DATE
    // ============================================================

    @Operation(
            summary = "Get appointments by date"
    )
    @GetMapping("/date")
    public ResponseEntity<List<AdminAppointmentResponse>>
    getAppointmentsByDate(

            @RequestParam
            @DateTimeFormat(
                    iso = DateTimeFormat.ISO.DATE
            )
            LocalDate date

    ) {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getAppointmentsByDate(date)
        );
    }


    // ============================================================
    // EXISTING - GET BY STATUS
    // ============================================================

    @Operation(
            summary = "Get appointments by status"
    )
    @GetMapping("/status")
    public ResponseEntity<List<AdminAppointmentResponse>>
    getAppointmentsByStatus(

            @RequestParam
            AppointmentStatus status

    ) {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getAppointmentsByStatus(status)
        );
    }


    // ============================================================
    // EXISTING - GET BY DOCTOR
    // ============================================================

    @Operation(
            summary = "Get appointments by doctor"
    )
    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<AdminAppointmentResponse>>
    getAppointmentsByDoctor(

            @PathVariable
            Long doctorId

    ) {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getAppointmentsByDoctor(doctorId)
        );
    }


    // ============================================================
    // EXISTING - GET BY PATIENT
    // ============================================================

    @Operation(
            summary = "Get appointments by patient"
    )
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<AdminAppointmentResponse>>
    getAppointmentsByPatient(

            @PathVariable
            Long patientId

    ) {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getAppointmentsByPatient(patientId)
        );
    }


    // ============================================================
    // PAGINATED - GET ALL
    // ============================================================

    @Operation(
            summary = "Get paginated appointments"
    )
    @GetMapping("/paged")
    public ResponseEntity<PageResponse<AdminAppointmentResponse>>
    getAllAppointmentsPaged(

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "20")
            int size,

            @RequestParam(defaultValue = "appointmentDate")
            String sortBy,

            @RequestParam(defaultValue = "asc")
            String sortDirection

    ) {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getAllAppointments(
                                page,
                                size,
                                sortBy,
                                sortDirection
                        )
        );
    }


    // ============================================================
    // PAGINATED - DATE
    // ============================================================

    @Operation(
            summary = "Get paginated appointments by date"
    )
    @GetMapping("/paged/date")
    public ResponseEntity<PageResponse<AdminAppointmentResponse>>
    getAppointmentsByDatePaged(

            @RequestParam
            @DateTimeFormat(
                    iso = DateTimeFormat.ISO.DATE
            )
            LocalDate date,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "20")
            int size,

            @RequestParam(defaultValue = "appointmentTime")
            String sortBy,

            @RequestParam(defaultValue = "asc")
            String sortDirection

    ) {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getAppointmentsByDate(
                                date,
                                page,
                                size,
                                sortBy,
                                sortDirection
                        )
        );
    }


    // ============================================================
    // PAGINATED - STATUS
    // ============================================================

    @Operation(
            summary = "Get paginated appointments by status"
    )
    @GetMapping("/paged/status")
    public ResponseEntity<PageResponse<AdminAppointmentResponse>>
    getAppointmentsByStatusPaged(

            @RequestParam
            AppointmentStatus status,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "20")
            int size,

            @RequestParam(defaultValue = "appointmentDate")
            String sortBy,

            @RequestParam(defaultValue = "asc")
            String sortDirection

    ) {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getAppointmentsByStatus(
                                status,
                                page,
                                size,
                                sortBy,
                                sortDirection
                        )
        );
    }


    // ============================================================
    // PAGINATED - DOCTOR
    // ============================================================

    @Operation(
            summary = "Get paginated appointments by doctor"
    )
    @GetMapping("/paged/doctor/{doctorId}")
    public ResponseEntity<PageResponse<AdminAppointmentResponse>>
    getAppointmentsByDoctorPaged(

            @PathVariable
            Long doctorId,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "20")
            int size,

            @RequestParam(defaultValue = "appointmentDate")
            String sortBy,

            @RequestParam(defaultValue = "asc")
            String sortDirection

    ) {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getAppointmentsByDoctor(
                                doctorId,
                                page,
                                size,
                                sortBy,
                                sortDirection
                        )
        );
    }


    // ============================================================
    // PAGINATED - PATIENT
    // ============================================================

    @Operation(
            summary = "Get paginated appointments by patient"
    )
    @GetMapping("/paged/patient/{patientId}")
    public ResponseEntity<PageResponse<AdminAppointmentResponse>>
    getAppointmentsByPatientPaged(

            @PathVariable
            Long patientId,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "20")
            int size,

            @RequestParam(defaultValue = "appointmentDate")
            String sortBy,

            @RequestParam(defaultValue = "asc")
            String sortDirection

    ) {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getAppointmentsByPatient(
                                patientId,
                                page,
                                size,
                                sortBy,
                                sortDirection
                        )
        );
    }


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Operation(
            summary = "Search and filter appointments"
    )
    @GetMapping("/search")
    public ResponseEntity<PageResponse<AdminAppointmentResponse>>
    searchAppointments(

            @RequestParam(required = false)
            String search,

            @RequestParam(required = false)
            @DateTimeFormat(
                    iso = DateTimeFormat.ISO.DATE
            )
            LocalDate date,

            @RequestParam(required = false)
            AppointmentStatus status,

            @RequestParam(required = false)
            Long doctorId,

            @RequestParam(required = false)
            Long patientId,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "20")
            int size,

            @RequestParam(defaultValue = "appointmentDate")
            String sortBy,

            @RequestParam(defaultValue = "asc")
            String sortDirection

    ) {

        return ResponseEntity.ok(
                adminAppointmentService
                        .searchAppointments(
                                search,
                                date,
                                status,
                                doctorId,
                                patientId,
                                page,
                                size,
                                sortBy,
                                sortDirection
                        )
        );
    }


    // ============================================================
    // DASHBOARD
    // ============================================================

    @Operation(
            summary = "Get appointment dashboard statistics"
    )
    @GetMapping("/dashboard")
    public ResponseEntity<AppointmentStatisticsResponse>
    getDashboardStatistics() {

        return ResponseEntity.ok(
                adminAppointmentService
                        .getDashboardStatistics()
        );
    }
}