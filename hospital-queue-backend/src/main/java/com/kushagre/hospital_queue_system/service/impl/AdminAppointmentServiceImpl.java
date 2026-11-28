package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.admin.AdminAppointmentResponse;
import com.kushagre.hospital_queue_system.dto.admin.AppointmentStatisticsResponse;
import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.mapper.AdminAppointmentMapper;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import com.kushagre.hospital_queue_system.repository.DoctorRepository;
import com.kushagre.hospital_queue_system.repository.PatientRepository;
import com.kushagre.hospital_queue_system.service.AdminAppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class AdminAppointmentServiceImpl
        implements AdminAppointmentService {

    private final AppointmentRepository appointmentRepository;

    private final DoctorRepository doctorRepository;

    private final PatientRepository patientRepository;

    private final AdminAppointmentMapper adminAppointmentMapper;


    // ============================================================
    // EXISTING - GET ALL
    // ============================================================

    @Override
    public List<AdminAppointmentResponse> getAllAppointments() {

        return appointmentRepository
                .findAll(
                        Sort.by(
                                Sort.Direction.ASC,
                                "appointmentDate"
                        ).and(
                                Sort.by(
                                        Sort.Direction.ASC,
                                        "appointmentTime"
                                )
                        )
                )
                .stream()
                .map(adminAppointmentMapper::toResponse)
                .toList();
    }


    // ============================================================
    // EXISTING - GET BY DATE
    // ============================================================

    @Override
    public List<AdminAppointmentResponse> getAppointmentsByDate(
            LocalDate date
    ) {

        return appointmentRepository
                .findByAppointmentDate(date)
                .stream()
                .sorted(
                        java.util.Comparator
                                .comparing(Appointment::getAppointmentTime)
                )
                .map(adminAppointmentMapper::toResponse)
                .toList();
    }


    // ============================================================
    // EXISTING - GET BY STATUS
    // ============================================================

    @Override
    public List<AdminAppointmentResponse> getAppointmentsByStatus(
            AppointmentStatus status
    ) {

        return appointmentRepository
                .findByStatus(status)
                .stream()
                .sorted(
                        java.util.Comparator
                                .comparing(
                                        Appointment::getAppointmentDate
                                )
                                .thenComparing(
                                        Appointment::getAppointmentTime
                                )
                )
                .map(adminAppointmentMapper::toResponse)
                .toList();
    }


    // ============================================================
    // EXISTING - GET BY DOCTOR
    // ============================================================

    @Override
    public List<AdminAppointmentResponse> getAppointmentsByDoctor(
            Long doctorId
    ) {

        Doctor doctor =
                doctorRepository
                        .findById(doctorId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Doctor not found."
                                )
                        );

        return appointmentRepository
                .findByDoctor(doctor)
                .stream()
                .sorted(
                        java.util.Comparator
                                .comparing(
                                        Appointment::getAppointmentDate
                                )
                                .thenComparing(
                                        Appointment::getAppointmentTime
                                )
                )
                .map(adminAppointmentMapper::toResponse)
                .toList();
    }


    // ============================================================
    // EXISTING - GET BY PATIENT
    // ============================================================

    @Override
    public List<AdminAppointmentResponse> getAppointmentsByPatient(
            Long patientId
    ) {

        Patient patient =
                patientRepository
                        .findById(patientId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Patient not found."
                                )
                        );

        return appointmentRepository
                .findByPatient(patient)
                .stream()
                .sorted(
                        java.util.Comparator
                                .comparing(
                                        Appointment::getAppointmentDate
                                )
                                .thenComparing(
                                        Appointment::getAppointmentTime
                                )
                )
                .map(adminAppointmentMapper::toResponse)
                .toList();
    }


    // ============================================================
    // DASHBOARD STATISTICS
    // ============================================================

    @Override
    public AppointmentStatisticsResponse getDashboardStatistics() {

        LocalDate today = LocalDate.now();

        return AppointmentStatisticsResponse.builder()

                .totalAppointments(
                        appointmentRepository.count()
                )

                .todayAppointments(
                        appointmentRepository
                                .countByAppointmentDate(today)
                )

                .completedAppointments(
                        appointmentRepository
                                .countByStatus(
                                        AppointmentStatus.COMPLETED
                                )
                )

                .cancelledAppointments(
                        appointmentRepository
                                .countByStatus(
                                        AppointmentStatus.CANCELLED
                                )
                )

                .noShowAppointments(
                        appointmentRepository
                                .countByStatus(
                                        AppointmentStatus.NO_SHOW
                                )
                )

                .activeDoctors(
                        doctorRepository
                                .countByUserAccountStatus(
                                        AccountStatus.ACTIVE
                                )
                )

                .activePatients(
                        patientRepository
                                .countByUserAccountStatus(
                                        AccountStatus.ACTIVE
                                )
                )

                .build();
    }


    // ============================================================
    // PAGINATED - GET ALL
    // ============================================================

    @Override
    public PageResponse<AdminAppointmentResponse> getAllAppointments(
            int page,
            int size,
            String sortBy,
            String sortDirection
    ) {

        Pageable pageable =
                createPageable(
                        page,
                        size,
                        sortBy,
                        sortDirection
                );

        return toPageResponse(
                appointmentRepository.findAll(
                        pageable
                )
        );
    }


    // ============================================================
    // PAGINATED - GET BY DATE
    // ============================================================

    @Override
    public PageResponse<AdminAppointmentResponse> getAppointmentsByDate(
            LocalDate date,
            int page,
            int size,
            String sortBy,
            String sortDirection
    ) {

        Pageable pageable =
                createPageable(
                        page,
                        size,
                        sortBy,
                        sortDirection
                );

        return toPageResponse(
                appointmentRepository.findByAppointmentDate(
                        date,
                        pageable
                )
        );
    }


    // ============================================================
    // PAGINATED - GET BY STATUS
    // ============================================================

    @Override
    public PageResponse<AdminAppointmentResponse> getAppointmentsByStatus(
            AppointmentStatus status,
            int page,
            int size,
            String sortBy,
            String sortDirection
    ) {

        Pageable pageable =
                createPageable(
                        page,
                        size,
                        sortBy,
                        sortDirection
                );

        return toPageResponse(
                appointmentRepository.findByStatus(
                        status,
                        pageable
                )
        );
    }


    // ============================================================
    // PAGINATED - GET BY DOCTOR
    // ============================================================

    @Override
    public PageResponse<AdminAppointmentResponse> getAppointmentsByDoctor(
            Long doctorId,
            int page,
            int size,
            String sortBy,
            String sortDirection
    ) {

        Doctor doctor =
                doctorRepository
                        .findById(doctorId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Doctor not found."
                                )
                        );

        Pageable pageable =
                createPageable(
                        page,
                        size,
                        sortBy,
                        sortDirection
                );

        return toPageResponse(
                appointmentRepository.findByDoctor(
                        doctor,
                        pageable
                )
        );
    }


    // ============================================================
    // PAGINATED - GET BY PATIENT
    // ============================================================

    @Override
    public PageResponse<AdminAppointmentResponse> getAppointmentsByPatient(
            Long patientId,
            int page,
            int size,
            String sortBy,
            String sortDirection
    ) {

        Patient patient =
                patientRepository
                        .findById(patientId)
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Patient not found."
                                )
                        );

        Pageable pageable =
                createPageable(
                        page,
                        size,
                        sortBy,
                        sortDirection
                );

        return toPageResponse(
                appointmentRepository.findByPatient(
                        patient,
                        pageable
                )
        );
    }


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Override
    public PageResponse<AdminAppointmentResponse> searchAppointments(

            String search,

            LocalDate date,

            AppointmentStatus status,

            Long doctorId,

            Long patientId,

            int page,

            int size,

            String sortBy,

            String sortDirection
    ) {

        validatePagination(page, size);

        search = normalize(search);

        Pageable pageable =
                createPageable(
                        page,
                        size,
                        sortBy,
                        sortDirection
                );

        Page<Appointment> appointmentPage =
                appointmentRepository.searchAppointments(
                        search,
                        date,
                        status,
                        doctorId,
                        patientId,
                        pageable
                );

        return toPageResponse(
                appointmentPage
        );
    }


    // ============================================================
    // PAGEABLE
    // ============================================================

    private Pageable createPageable(

            int page,

            int size,

            String sortBy,

            String sortDirection
    ) {

        validatePagination(page, size);

        String field =
                normalizeSortField(sortBy);

        Sort.Direction direction =
                "desc".equalsIgnoreCase(sortDirection)
                        ? Sort.Direction.DESC
                        : Sort.Direction.ASC;

        return PageRequest.of(
                page,
                size,
                Sort.by(
                        direction,
                        field
                )
        );
    }


    // ============================================================
    // SORT FIELD VALIDATION
    // ============================================================

    private String normalizeSortField(
            String sortBy
    ) {

        if (sortBy == null || sortBy.isBlank()) {
            return "appointmentDate";
        }

        Set<String> allowedFields =
                Set.of(
                        "id",
                        "appointmentNumber",
                        "appointmentDate",
                        "appointmentTime",
                        "status",
                        "createdAt"
                );

        if (!allowedFields.contains(sortBy)) {
            throw new IllegalArgumentException(
                    "Invalid appointment sort field."
            );
        }

        return sortBy;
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


    // ============================================================
    // NORMALIZE SEARCH
    // ============================================================

    private String normalize(
            String value
    ) {

        if (value == null) {
            return null;
        }

        String normalized =
                value.trim();

        return normalized.isEmpty()
                ? null
                : normalized;
    }


    // ============================================================
    // PAGE RESPONSE
    // ============================================================

    private PageResponse<AdminAppointmentResponse> toPageResponse(
            Page<Appointment> appointmentPage
    ) {

        return PageResponse
                .<AdminAppointmentResponse>builder()
                .content(
                        appointmentPage
                                .getContent()
                                .stream()
                                .map(
                                        adminAppointmentMapper::toResponse
                                )
                                .toList()
                )
                .page(
                        appointmentPage.getNumber()
                )
                .size(
                        appointmentPage.getSize()
                )
                .totalElements(
                        appointmentPage.getTotalElements()
                )
                .totalPages(
                        appointmentPage.getTotalPages()
                )
                .first(
                        appointmentPage.isFirst()
                )
                .last(
                        appointmentPage.isLast()
                )
                .empty(
                        appointmentPage.isEmpty()
                )
                .build();
    }
}