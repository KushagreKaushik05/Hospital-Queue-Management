package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.common.PageResponse;
import com.kushagre.hospital_queue_system.dto.patient.PatientResponse;
import com.kushagre.hospital_queue_system.dto.patient.UpdatePatientRequest;
import com.kushagre.hospital_queue_system.entity.AuditLog;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import com.kushagre.hospital_queue_system.entity.enums.AuditEntityType;
import com.kushagre.hospital_queue_system.entity.enums.BloodGroup;
import com.kushagre.hospital_queue_system.entity.enums.Gender;
import com.kushagre.hospital_queue_system.mapper.PatientMapper;
import com.kushagre.hospital_queue_system.repository.PatientRepository;
import com.kushagre.hospital_queue_system.service.AuditService;
import com.kushagre.hospital_queue_system.service.CurrentUserService;
import com.kushagre.hospital_queue_system.service.PatientService;
import com.kushagre.hospital_queue_system.service.UserAccountService;
import com.kushagre.hospital_queue_system.service.helper.PatientHelperService;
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
public class PatientServiceImpl
        implements PatientService {

    private final PatientRepository patientRepository;

    private final PatientMapper patientMapper;

    private final CurrentUserService currentUserService;

    private final PatientHelperService patientHelperService;

    private final UserAccountService userAccountService;

    private final AuditService auditService;


    // ============================================================
    // GET MY PROFILE
    // ============================================================

    @Override
    public PatientResponse getMyProfile() {

        Patient patient =
                patientHelperService.getPatientOrThrow(
                        currentUserService.getCurrentUser()
                );

        return patientMapper.toResponse(
                patient
        );
    }


    // ============================================================
    // UPDATE MY PROFILE
    // ============================================================

    @Override
    @Transactional
    public PatientResponse updateMyProfile(
            UpdatePatientRequest request
    ) {

        Patient patient =
                patientHelperService.getPatientOrThrow(
                        currentUserService.getCurrentUser()
                );

        if (request.getDateOfBirth() != null) {

            patient.setDateOfBirth(
                    request.getDateOfBirth()
            );
        }

        if (request.getGender() != null) {

            patient.setGender(
                    request.getGender()
            );
        }

        if (request.getBloodGroup() != null) {

            patient.setBloodGroup(
                    request.getBloodGroup()
            );
        }

        if (request.getAddress() != null) {

            patient.setAddress(
                    request.getAddress()
            );
        }

        if (request.getEmergencyContact() != null) {

            patient.setEmergencyContact(
                    request.getEmergencyContact()
            );
        }

        Patient updatedPatient =
                patientRepository.save(
                        patient
                );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.PATIENT.name()
                        )
                        .entityId(
                                updatedPatient
                                        .getId()
                                        .toString()
                        )
                        .action(
                                AuditAction.USER_UPDATED
                        )
                        .oldValue("PROFILE")
                        .newValue("PROFILE_UPDATED")
                        .build()
        );

        return patientMapper.toResponse(
                updatedPatient
        );
    }


    // ============================================================
    // GET PATIENT BY ID
    // ============================================================

    @Override
    public PatientResponse getPatientById(
            Long patientId
    ) {

        Patient patient =
                patientHelperService.getPatientOrThrow(
                        patientId
                );

        return patientMapper.toResponse(
                patient
        );
    }


    // ============================================================
    // GET ALL ACTIVE PATIENTS
    // ============================================================

    @Override
    public List<PatientResponse> getAllPatients() {

        return patientRepository
                .findByUserAccountStatus(
                        AccountStatus.ACTIVE
                )
                .stream()
                .map(patientMapper::toResponse)
                .toList();
    }


    // ============================================================
    // PAGINATION + SEARCH + FILTER
    // ============================================================

    @Override
    public PageResponse<PatientResponse> getAllPatientsPaged(
            int page,
            int size,
            String search,
            Gender gender,
            BloodGroup bloodGroup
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

        Page<Patient> patientPage =
                patientRepository.searchPatients(
                        search,
                        gender,
                        bloodGroup,
                        AccountStatus.ACTIVE,
                        pageable
                );

        List<PatientResponse> content =
                patientPage
                        .getContent()
                        .stream()
                        .map(patientMapper::toResponse)
                        .toList();

        return PageResponse.<PatientResponse>builder()
                .content(content)
                .page(patientPage.getNumber())
                .size(patientPage.getSize())
                .totalElements(
                        patientPage.getTotalElements()
                )
                .totalPages(
                        patientPage.getTotalPages()
                )
                .first(
                        patientPage.isFirst()
                )
                .last(
                        patientPage.isLast()
                )
                .empty(
                        patientPage.isEmpty()
                )
                .build();
    }


    // ============================================================
    // DELETE MY ACCOUNT
    // ============================================================

    @Override
    @Transactional
    public void deleteMyAccount() {

        Patient patient =
                patientHelperService.getPatientOrThrow(
                        currentUserService.getCurrentUser()
                );

        userAccountService.deactivateAccount(
                patient.getUser()
        );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.PATIENT.name()
                        )
                        .entityId(
                                patient.getId()
                                        .toString()
                        )
                        .action(
                                AuditAction.USER_DEACTIVATED
                        )
                        .oldValue("ACTIVE")
                        .newValue("DEACTIVATED")
                        .build()
        );
    }


    // ============================================================
    // DELETE PATIENT - ADMIN
    // ============================================================

    @Override
    @Transactional
    public void deletePatient(
            Long patientId
    ) {

        Patient patient =
                patientHelperService.getPatientOrThrow(
                        patientId
                );

        userAccountService.deactivateAccount(
                patient.getUser()
        );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.PATIENT.name()
                        )
                        .entityId(
                                patient.getId()
                                        .toString()
                        )
                        .action(
                                AuditAction.USER_DEACTIVATED
                        )
                        .oldValue("ACTIVE")
                        .newValue("DEACTIVATED")
                        .build()
        );
    }
}