package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.schedule.CreateDoctorScheduleRequest;
import com.kushagre.hospital_queue_system.dto.schedule.DoctorScheduleResponse;
import com.kushagre.hospital_queue_system.dto.schedule.UpdateDoctorScheduleRequest;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.DoctorSchedule;
import com.kushagre.hospital_queue_system.entity.enums.AuditAction;
import com.kushagre.hospital_queue_system.exception.InvalidDoctorScheduleException;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.exception.ScheduleAlreadyExistsException;
import com.kushagre.hospital_queue_system.mapper.DoctorScheduleMapper;
import com.kushagre.hospital_queue_system.repository.DoctorScheduleRepository;
import com.kushagre.hospital_queue_system.service.AuditService;
import com.kushagre.hospital_queue_system.service.CurrentUserService;
import com.kushagre.hospital_queue_system.service.DoctorScheduleService;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.Duration;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class DoctorScheduleServiceImpl
        implements DoctorScheduleService {

    private final DoctorScheduleRepository doctorScheduleRepository;

    private final DoctorScheduleMapper doctorScheduleMapper;

    private final CurrentUserService currentUserService;

    private final AuditService auditService;


    // ============================================================
    // CREATE
    // ============================================================

    @Override
    @Transactional
    public DoctorScheduleResponse createSchedule(
            CreateDoctorScheduleRequest request
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        validateEffectiveFromDay(
                request.dayOfWeek(),
                request.effectiveFrom()
        );

        if (
                doctorScheduleRepository
                        .existsByDoctorAndDayOfWeekAndEffectiveFrom(
                                doctor,
                                request.dayOfWeek(),
                                request.effectiveFrom()
                        )
        ) {

            throw new ScheduleAlreadyExistsException(
                    "Schedule already exists for "
                            + request.dayOfWeek()
                            + " from "
                            + request.effectiveFrom()
            );
        }

        validateSchedule(
                request.startTime(),
                request.endTime(),
                request.slotDurationMinutes(),
                request.isWorking()
        );

        DoctorSchedule schedule =
                doctorScheduleMapper.toEntity(
                        request,
                        doctor
                );

        DoctorSchedule savedSchedule =
                doctorScheduleRepository.save(
                        schedule
                );

        auditService.log(
                AuditAction.DOCTOR_SCHEDULE_CREATED,
                "DOCTOR_SCHEDULE",
                savedSchedule.getId().toString(),
                null,
                request.dayOfWeek()
                        + " | "
                        + request.effectiveFrom()
        );

        return doctorScheduleMapper.toResponse(
                savedSchedule
        );
    }


    // ============================================================
    // UPDATE
    // ============================================================

    @Override
    @Transactional
    public DoctorScheduleResponse updateSchedule(
            DayOfWeek dayOfWeek,
            LocalDate effectiveFrom,
            UpdateDoctorScheduleRequest request
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        LocalDate targetDate =
                effectiveFrom != null
                        ? effectiveFrom
                        : LocalDate.now();

        DoctorSchedule schedule =
                doctorScheduleRepository
                        .findByDoctorAndDayOfWeekAndEffectiveFrom(
                                doctor,
                                dayOfWeek,
                                targetDate
                        )
                        .orElseGet(() ->
                                findEffectiveScheduleOrThrow(
                                        doctor,
                                        dayOfWeek,
                                        targetDate
                                )
                        );

        validateSchedule(
                request.startTime(),
                request.endTime(),
                request.slotDurationMinutes(),
                request.isWorking()
        );

        doctorScheduleMapper.updateEntity(
                schedule,
                request
        );

        DoctorSchedule updatedSchedule =
                doctorScheduleRepository.save(
                        schedule
                );

        auditService.log(
                AuditAction.DOCTOR_SCHEDULE_UPDATED,
                "DOCTOR_SCHEDULE",
                updatedSchedule.getId().toString(),
                dayOfWeek
                        + " | "
                        + targetDate,
                "UPDATED"
        );

        return doctorScheduleMapper.toResponse(
                updatedSchedule
        );
    }


    // ============================================================
    // GET EFFECTIVE SCHEDULE FOR ONE DAY
    // ============================================================

    @Override
    public DoctorScheduleResponse getSchedule(
            DayOfWeek dayOfWeek,
            LocalDate date
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        LocalDate targetDate =
                date != null
                        ? date
                        : LocalDate.now();

        DoctorSchedule schedule =
                findEffectiveScheduleOrThrow(
                        doctor,
                        dayOfWeek,
                        targetDate
                );

        return doctorScheduleMapper.toResponse(
                schedule
        );
    }


    // ============================================================
    // GET EFFECTIVE SCHEDULES FOR WEEK
    // ============================================================

    @Override
    public List<DoctorScheduleResponse> getMySchedules(
            LocalDate date
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        LocalDate targetDate =
                date != null
                        ? date
                        : LocalDate.now();

        /*
         * Find Monday of the requested week.
         */
        LocalDate weekStart =
                targetDate.with(
                        DayOfWeek.MONDAY
                );

        List<DoctorScheduleResponse> schedules =
                new ArrayList<>();

        /*
         * Resolve each calendar date separately.
         *
         * This is important because the effective schedule
         * depends on the actual date, not only DayOfWeek.
         */
        for (int i = 0; i < 7; i++) {

            LocalDate calendarDate =
                    weekStart.plusDays(i);

            DayOfWeek dayOfWeek =
                    calendarDate.getDayOfWeek();

            List<DoctorSchedule> effectiveSchedules =
                    doctorScheduleRepository
                            .findByDoctorAndDayOfWeekAndEffectiveFromLessThanEqualOrderByEffectiveFromDesc(
                                    doctor,
                                    dayOfWeek,
                                    calendarDate
                            );

            /*
             * No schedule configured for this day.
             */
            if (effectiveSchedules.isEmpty()) {
                continue;
            }

            /*
             * First result is the latest schedule whose
             * effectiveFrom <= calendarDate.
             */
            DoctorSchedule effectiveSchedule =
                    effectiveSchedules.get(0);

            schedules.add(
                    doctorScheduleMapper.toResponse(
                            effectiveSchedule
                    )
            );
        }

        return schedules;
    }


    // ============================================================
    // DELETE
    // ============================================================

    @Override
    @Transactional
    public void deleteSchedule(
            DayOfWeek dayOfWeek,
            LocalDate effectiveFrom
    ) {

        Doctor doctor =
                currentUserService.getCurrentDoctor();

        LocalDate targetDate =
                effectiveFrom != null
                        ? effectiveFrom
                        : LocalDate.now();

        DoctorSchedule schedule =
                doctorScheduleRepository
                        .findByDoctorAndDayOfWeekAndEffectiveFrom(
                                doctor,
                                dayOfWeek,
                                targetDate
                        )
                        .orElseGet(() ->
                                findEffectiveScheduleOrThrow(
                                        doctor,
                                        dayOfWeek,
                                        targetDate
                                )
                        );

        Long scheduleId =
                schedule.getId();

        doctorScheduleRepository.delete(
                schedule
        );

        auditService.log(
                AuditAction.DOCTOR_SCHEDULE_DELETED,
                "DOCTOR_SCHEDULE",
                scheduleId.toString(),
                dayOfWeek
                        + " | "
                        + targetDate,
                null
        );
    }


    // ============================================================
    // FIND EFFECTIVE SCHEDULE
    // ============================================================

    private DoctorSchedule findEffectiveScheduleOrThrow(
            Doctor doctor,
            DayOfWeek dayOfWeek,
            LocalDate date
    ) {

        return doctorScheduleRepository
                .findByDoctorAndDayOfWeekAndEffectiveFromLessThanEqualOrderByEffectiveFromDesc(
                        doctor,
                        dayOfWeek,
                        date
                )
                .stream()
                .findFirst()
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Schedule not found for "
                                        + dayOfWeek
                                        + " on "
                                        + date
                        )
                );
    }


    // ============================================================
    // VALIDATE EFFECTIVE DATE
    // ============================================================

    private void validateEffectiveFromDay(
            DayOfWeek dayOfWeek,
            LocalDate effectiveFrom
    ) {

        if (effectiveFrom == null) {

            throw new InvalidDoctorScheduleException(
                    "Effective-from date is required."
            );
        }

        if (dayOfWeek == null) {

            throw new InvalidDoctorScheduleException(
                    "Day of week is required."
            );
        }

        if (
                effectiveFrom.getDayOfWeek()
                        != dayOfWeek
        ) {

            throw new InvalidDoctorScheduleException(
                    "Effective-from date must fall on "
                            + dayOfWeek
                            + "."
            );
        }
    }


    // ============================================================
    // VALIDATE SCHEDULE
    // ============================================================

    private void validateSchedule(
            java.time.LocalTime startTime,
            java.time.LocalTime endTime,
            Integer slotDurationMinutes,
            Boolean isWorking
    ) {

        if (!Boolean.TRUE.equals(isWorking)) {
            return;
        }

        if (!startTime.isBefore(endTime)) {

            throw new InvalidDoctorScheduleException(
                    "Start time must be before end time."
            );
        }

        long workingMinutes =
                Duration.between(
                        startTime,
                        endTime
                ).toMinutes();

        if (slotDurationMinutes > workingMinutes) {

            throw new InvalidDoctorScheduleException(
                    "Slot duration cannot exceed working hours."
            );
        }

        if (
                workingMinutes % slotDurationMinutes != 0
        ) {

            throw new InvalidDoctorScheduleException(
                    "Working hours must be divisible by slot duration."
            );
        }
    }
}