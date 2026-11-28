package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.doctor.CreateDoctorAccountRequest;
import com.kushagre.hospital_queue_system.dto.doctor.DoctorResponse;
import com.kushagre.hospital_queue_system.dto.doctor.UpdateDoctorRequest;
import com.kushagre.hospital_queue_system.dto.internal.UserCreationRequest;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.Department;
import com.kushagre.hospital_queue_system.entity.enums.Role;
import com.kushagre.hospital_queue_system.entity.enums.Specialization;
import com.kushagre.hospital_queue_system.mapper.DoctorMapper;
import com.kushagre.hospital_queue_system.repository.DoctorRepository;
import com.kushagre.hospital_queue_system.service.CurrentUserService;
import com.kushagre.hospital_queue_system.service.DoctorService;
import com.kushagre.hospital_queue_system.service.UserAccountService;
import com.kushagre.hospital_queue_system.service.UserCreationService;
import com.kushagre.hospital_queue_system.service.generator.EmployeeIdGeneratorService;
import com.kushagre.hospital_queue_system.service.helper.DoctorHelperService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DoctorServiceImpl
        implements DoctorService {

    private final DoctorRepository doctorRepository;

    private final DoctorMapper doctorMapper;

    private final CurrentUserService currentUserService;

    private final UserCreationService userCreationService;

    private final EmployeeIdGeneratorService employeeIdGeneratorService;

    private final UserAccountService userAccountService;

    private final DoctorHelperService doctorHelperService;


    // ============================================================
    // CREATE DOCTOR
    // ============================================================

    @Override
    @Transactional
    public DoctorResponse createDoctor(
            CreateDoctorAccountRequest request
    ) {

        UserCreationRequest userRequest =
                UserCreationRequest.builder()
                        .fullName(request.getFullName())
                        .email(request.getEmail())
                        .password(request.getPassword())
                        .phone(request.getPhone())
                        .role(Role.DOCTOR)
                        .build();

        User user =
                userCreationService.createUser(
                        userRequest
                );

        Doctor doctor =
                doctorMapper.toEntity(
                        user,
                        employeeIdGeneratorService
                                .generateDoctorEmployeeId(),
                        request
                );

        Doctor savedDoctor =
                doctorRepository.save(
                        doctor
                );

        return doctorMapper.toResponse(
                savedDoctor
        );
    }


    // ============================================================
    // GET MY PROFILE
    // ============================================================

    @Override
    public DoctorResponse getMyProfile() {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        return doctorMapper.toResponse(
                doctor
        );
    }


    // ============================================================
    // UPDATE MY PROFILE
    // ============================================================

    @Override
    @Transactional
    public DoctorResponse updateMyProfile(
            UpdateDoctorRequest request
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        if (request.getDepartment() != null) {

            doctor.setDepartment(
                    request.getDepartment()
            );
        }

        if (request.getSpecialization() != null) {

            doctor.setSpecialization(
                    request.getSpecialization()
            );
        }

        if (request.getQualification() != null) {

            doctor.setQualification(
                    request.getQualification()
            );
        }

        if (request.getExperienceYears() != null) {

            doctor.setExperienceYears(
                    request.getExperienceYears()
            );
        }

        if (request.getConsultationFee() != null) {

            doctor.setConsultationFee(
                    request.getConsultationFee()
            );
        }

        Doctor updatedDoctor =
                doctorRepository.save(
                        doctor
                );

        return doctorMapper.toResponse(
                updatedDoctor
        );
    }


    // ============================================================
    // GET DOCTOR BY ID
    // ============================================================

    @Override
    public DoctorResponse getDoctorById(
            Long id
    ) {

        Doctor doctor =
                doctorHelperService
                        .getActiveDoctorOrThrow(
                                id
                        );

        return doctorMapper.toResponse(
                doctor
        );
    }


    // ============================================================
    // GET ALL ACTIVE DOCTORS
    // ============================================================

    @Override
    public List<DoctorResponse> getAllDoctors() {

        return doctorRepository
                .findByUserAccountStatus(
                        AccountStatus.ACTIVE
                )
                .stream()
                .map(doctorMapper::toResponse)
                .toList();
    }


    // ============================================================
    // GET PAGINATED ACTIVE DOCTORS
    // ============================================================

    @Override
    public PageResponse<DoctorResponse> getAllDoctorsPaged(
            int page,
            int size
    ) {

        Pageable pageable =
                PageRequest.of(
                        page,
                        size,
                        Sort.by(
                                Sort.Direction.ASC,
                                "id"
                        )
                );

        Page<Doctor> doctorPage =
                doctorRepository
                        .findByUserAccountStatus(
                                AccountStatus.ACTIVE,
                                pageable
                        );

        List<DoctorResponse> content =
                doctorPage
                        .getContent()
                        .stream()
                        .map(doctorMapper::toResponse)
                        .toList();

        return PageResponse.<DoctorResponse>builder()
                .content(content)
                .page(doctorPage.getNumber())
                .size(doctorPage.getSize())
                .totalElements(
                        doctorPage.getTotalElements()
                )
                .totalPages(
                        doctorPage.getTotalPages()
                )
                .first(
                        doctorPage.isFirst()
                )
                .last(
                        doctorPage.isLast()
                )
                .empty(
                        doctorPage.isEmpty()
                )
                .build();
    }


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Override
    public PageResponse<DoctorResponse> searchDoctors(
            String search,
            Department department,
            Specialization specialization,
            int page,
            int size
    ) {

        String normalizedSearch =
                search == null
                        ? null
                        : search.trim();

        if (normalizedSearch != null
                && normalizedSearch.isBlank()) {

            normalizedSearch = null;
        }

        Pageable pageable =
                PageRequest.of(
                        page,
                        size,
                        Sort.by(
                                Sort.Direction.ASC,
                                "id"
                        )
                );

        Page<Doctor> doctorPage =
                doctorRepository.searchDoctors(
                        normalizedSearch,
                        department,
                        specialization,
                        AccountStatus.ACTIVE,
                        pageable
                );

        List<DoctorResponse> content =
                doctorPage
                        .getContent()
                        .stream()
                        .map(doctorMapper::toResponse)
                        .toList();

        return PageResponse.<DoctorResponse>builder()
                .content(content)
                .page(doctorPage.getNumber())
                .size(doctorPage.getSize())
                .totalElements(
                        doctorPage.getTotalElements()
                )
                .totalPages(
                        doctorPage.getTotalPages()
                )
                .first(
                        doctorPage.isFirst()
                )
                .last(
                        doctorPage.isLast()
                )
                .empty(
                        doctorPage.isEmpty()
                )
                .build();
    }


    // ============================================================
    // GET DOCTORS BY DEPARTMENT
    // ============================================================

    @Override
    public List<DoctorResponse> getDoctorsByDepartment(
            Department department
    ) {

        return doctorRepository
                .findByDepartment(
                        department
                )
                .stream()
                .map(doctorMapper::toResponse)
                .toList();
    }


    // ============================================================
    // GET DOCTORS BY SPECIALIZATION
    // ============================================================

    @Override
    public List<DoctorResponse> getDoctorsBySpecialization(
            Specialization specialization
    ) {

        return doctorRepository
                .findBySpecialization(
                        specialization
                )
                .stream()
                .map(doctorMapper::toResponse)
                .toList();
    }


    // ============================================================
    // DELETE / DEACTIVATE DOCTOR
    // ============================================================

    @Override
    @Transactional
    public void deleteDoctor(
            Long id
    ) {

        Doctor doctor =
                doctorHelperService
                        .getDoctorOrThrow(
                                id
                        );

        userAccountService.deactivateAccount(
                doctor.getUser()
        );
    }
}