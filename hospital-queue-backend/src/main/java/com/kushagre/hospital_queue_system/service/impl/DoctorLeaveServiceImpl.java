package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.schedule.CreateDoctorLeaveRequest;
import com.kushagre.hospital_queue_system.dto.schedule.DoctorLeaveResponse;
import com.kushagre.hospital_queue_system.dto.schedule.UpdateDoctorLeaveRequest;
import com.kushagre.hospital_queue_system.entity.AuditLog;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.DoctorLeave;
import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import com.kushagre.hospital_queue_system.entity.enums.AuditEntityType;
import com.kushagre.hospital_queue_system.exception.DoctorLeaveAlreadyExistsException;
import com.kushagre.hospital_queue_system.exception.InvalidDoctorLeaveException;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.mapper.DoctorLeaveMapper;
import com.kushagre.hospital_queue_system.repository.DoctorLeaveRepository;
import com.kushagre.hospital_queue_system.service.AuditService;
import com.kushagre.hospital_queue_system.service.CurrentUserService;
import com.kushagre.hospital_queue_system.service.DoctorLeaveService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DoctorLeaveServiceImpl
        implements DoctorLeaveService {

    private final DoctorLeaveRepository doctorLeaveRepository;

    private final DoctorLeaveMapper doctorLeaveMapper;

    private final CurrentUserService currentUserService;

    private final AuditService auditService;


    @Override
    @Transactional
    public DoctorLeaveResponse createLeave(
            CreateDoctorLeaveRequest request
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        if (
                doctorLeaveRepository.existsByDoctorAndLeaveDate(
                        doctor,
                        request.leaveDate()
                )
        ) {

            throw new DoctorLeaveAlreadyExistsException(
                    "Doctor already has leave on "
                            + request.leaveDate()
            );
        }

        validateLeaveDate(
                request.leaveDate()
        );

        DoctorLeave doctorLeave =
                doctorLeaveMapper.toEntity(
                        request,
                        doctor
                );

        DoctorLeave savedLeave =
                doctorLeaveRepository.save(
                        doctorLeave
                );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.DOCTOR_LEAVE.name()
                        )
                        .entityId(
                                savedLeave.getId().toString()
                        )
                        .action(
                                AuditAction.DOCTOR_LEAVE_CREATED
                        )
                        .oldValue(null)
                        .newValue(
                                request.leaveDate().toString()
                        )
                        .build()
        );

        return doctorLeaveMapper.toResponse(
                savedLeave
        );
    }


    @Override
    @Transactional
    public DoctorLeaveResponse updateLeave(
            LocalDate leaveDate,
            UpdateDoctorLeaveRequest request
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        DoctorLeave doctorLeave =
                getDoctorLeave(
                        doctor,
                        leaveDate
                );

        doctorLeaveMapper.updateEntity(
                doctorLeave,
                request
        );

        DoctorLeave updatedLeave =
                doctorLeaveRepository.save(
                        doctorLeave
                );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.DOCTOR_LEAVE.name()
                        )
                        .entityId(
                                updatedLeave.getId().toString()
                        )
                        .action(
                                AuditAction.DOCTOR_LEAVE_UPDATED
                        )
                        .oldValue(
                                leaveDate.toString()
                        )
                        .newValue("UPDATED")
                        .build()
        );

        return doctorLeaveMapper.toResponse(
                updatedLeave
        );
    }


    @Override
    public DoctorLeaveResponse getLeave(
            LocalDate leaveDate
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        DoctorLeave doctorLeave =
                getDoctorLeave(
                        doctor,
                        leaveDate
                );

        return doctorLeaveMapper.toResponse(
                doctorLeave
        );
    }


    @Override
    public List<DoctorLeaveResponse> getMyLeaves() {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        return doctorLeaveRepository
                .findByDoctorOrderByLeaveDateAsc(
                        doctor
                )
                .stream()
                .map(doctorLeaveMapper::toResponse)
                .toList();
    }


    @Override
    @Transactional
    public void deleteLeave(
            LocalDate leaveDate
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        DoctorLeave doctorLeave =
                getDoctorLeave(
                        doctor,
                        leaveDate
                );

        Long leaveId =
                doctorLeave.getId();

        doctorLeaveRepository.delete(
                doctorLeave
        );

        auditService.save(
                AuditLog.builder()
                        .entityType(
                                AuditEntityType.DOCTOR_LEAVE.name()
                        )
                        .entityId(
                                leaveId.toString()
                        )
                        .action(
                                AuditAction.DOCTOR_LEAVE_DELETED
                        )
                        .oldValue(
                                leaveDate.toString()
                        )
                        .newValue(null)
                        .build()
        );
    }


    private void validateLeaveDate(
            LocalDate leaveDate
    ) {

        if (leaveDate == null) {

            throw new InvalidDoctorLeaveException(
                    "Leave date is required."
            );
        }

        if (leaveDate.isBefore(
                LocalDate.now()
        )) {

            throw new InvalidDoctorLeaveException(
                    "Leave date cannot be in the past."
            );
        }
    }


    private DoctorLeave getDoctorLeave(
            Doctor doctor,
            LocalDate leaveDate
    ) {

        return doctorLeaveRepository
                .findByDoctorAndLeaveDate(
                        doctor,
                        leaveDate
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Doctor leave not found for date: "
                                        + leaveDate
                        )
                );
    }
}