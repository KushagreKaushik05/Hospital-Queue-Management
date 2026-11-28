package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.schedule.AvailableSlotResponse;
import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.DoctorSchedule;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import com.kushagre.hospital_queue_system.repository.DoctorLeaveRepository;
import com.kushagre.hospital_queue_system.repository.DoctorRepository;
import com.kushagre.hospital_queue_system.repository.DoctorScheduleRepository;
import com.kushagre.hospital_queue_system.service.SlotService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SlotServiceImpl
        implements SlotService {

    private final DoctorRepository doctorRepository;

    private final DoctorScheduleRepository doctorScheduleRepository;

    private final DoctorLeaveRepository doctorLeaveRepository;

    private final AppointmentRepository appointmentRepository;


    // ============================================================
    // GET AVAILABLE SLOTS
    // ============================================================

    @Override
    public List<AvailableSlotResponse> getAvailableSlots(
            Long doctorId,
            LocalDate appointmentDate
    ) {

        if (doctorId == null) {
            throw new IllegalArgumentException(
                    "Doctor ID cannot be null."
            );
        }

        if (appointmentDate == null) {
            throw new IllegalArgumentException(
                    "Appointment date cannot be null."
            );
        }

        Doctor doctor =
                getDoctor(doctorId);

        DayOfWeek dayOfWeek =
                appointmentDate.getDayOfWeek();

        DoctorSchedule schedule =
                doctorScheduleRepository
                        .findByDoctorAndDayOfWeekAndEffectiveFromLessThanEqualOrderByEffectiveFromDesc(
                                doctor,
                                dayOfWeek,
                                appointmentDate
                        )
                        .stream()
                        .findFirst()
                        .orElseThrow(() ->
                                new ResourceNotFoundException(
                                        "Doctor has no schedule for "
                                                + dayOfWeek
                                                + " on "
                                                + appointmentDate
                                )
                        );

        /*
         * Doctor does not work on this day.
         */
        if (!Boolean.TRUE.equals(
                schedule.getIsWorking()
        )) {

            return List.of();
        }

        /*
         * Doctor is on leave.
         */
        boolean onLeave =
                doctorLeaveRepository
                        .existsByDoctorAndLeaveDate(
                                doctor,
                                appointmentDate
                        );

        if (onLeave) {
            return List.of();
        }

        /*
         * Important:
         *
         * QueueManagementService has already moved WAITING
         * patients into earlier free slots.
         *
         * Therefore this query sees their NEW appointmentTime
         * and the patient's previous slot is now available.
         */
        List<Appointment> appointments =
                appointmentRepository
                        .findByDoctorAndAppointmentDate(
                                doctor,
                                appointmentDate
                        );

        return generateAvailableSlots(
                schedule,
                appointments,
                appointmentDate
        );
    }


    // ============================================================
    // CHECK SLOT AVAILABILITY
    // ============================================================

    @Override
    public boolean isSlotAvailable(
            Long doctorId,
            LocalDate appointmentDate,
            LocalTime appointmentTime
    ) {

        if (doctorId == null) {
            throw new IllegalArgumentException(
                    "Doctor ID cannot be null."
            );
        }

        if (appointmentDate == null) {
            throw new IllegalArgumentException(
                    "Appointment date cannot be null."
            );
        }

        if (appointmentTime == null) {
            throw new IllegalArgumentException(
                    "Appointment time cannot be null."
            );
        }

        return getAvailableSlots(
                doctorId,
                appointmentDate
        )
                .stream()
                .anyMatch(slot ->
                        slot.startTime()
                                .equals(appointmentTime)
                );
    }


    // ============================================================
    // GENERATE SLOTS
    // ============================================================

    private List<AvailableSlotResponse> generateAvailableSlots(
            DoctorSchedule schedule,
            List<Appointment> appointments,
            LocalDate appointmentDate
    ) {

        List<AvailableSlotResponse> availableSlots =
                new ArrayList<>();

        LocalTime currentTime =
                schedule.getStartTime();

        LocalTime now =
                LocalTime.now();

        boolean today =
                appointmentDate.equals(
                        LocalDate.now()
                );

        while (
                currentTime.isBefore(
                        schedule.getEndTime()
                )
        ) {

            LocalTime slotEndTime =
                    currentTime.plusMinutes(
                            schedule.getSlotDurationMinutes()
                    );

            /*
             * Do not generate a partial slot.
             */
            if (slotEndTime.isAfter(
                    schedule.getEndTime()
            )) {

                break;
            }

            /*
             * For today, only future slots are bookable.
             *
             * For future dates, all valid slots are considered.
             */
            boolean futureSlot =
                    !today
                            || currentTime.isAfter(now);

            if (
                    futureSlot
                            && !isBooked(
                            appointments,
                            currentTime
                    )
            ) {

                availableSlots.add(
                        new AvailableSlotResponse(
                                currentTime,
                                slotEndTime
                        )
                );
            }

            currentTime =
                    slotEndTime;
        }

        return availableSlots;
    }


    // ============================================================
    // CHECK WHETHER SLOT IS BOOKED
    // ============================================================

    private boolean isBooked(
            List<Appointment> appointments,
            LocalTime slotStartTime
    ) {

        return appointments
                .stream()
                .filter(appointment ->
                        isSlotOccupyingStatus(
                                appointment.getStatus()
                        )
                )
                .anyMatch(appointment ->
                        appointment
                                .getAppointmentTime()
                                .equals(
                                        slotStartTime
                                )
                );
    }


    // ============================================================
    // SLOT OCCUPYING STATUSES
    // ============================================================

    private boolean isSlotOccupyingStatus(
            AppointmentStatus status
    ) {

        if (status == null) {
            return false;
        }

        /*
         * These statuses occupy an appointment slot.
         *
         * COMPLETED/CANCELLED/NO_SHOW release their slots.
         */
        return switch (status) {

            case BOOKED,
                 CHECKED_IN,
                 WAITING,
                 IN_CONSULTATION -> true;

            case COMPLETED,
                 CANCELLED,
                 NO_SHOW -> false;
        };
    }


    // ============================================================
    // GET DOCTOR
    // ============================================================

    private Doctor getDoctor(
            Long doctorId
    ) {

        return doctorRepository
                .findById(doctorId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Doctor not found with id: "
                                        + doctorId
                        )
                );
    }
}