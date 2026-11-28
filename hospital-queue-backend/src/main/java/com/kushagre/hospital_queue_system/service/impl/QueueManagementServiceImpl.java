package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.DoctorSchedule;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import com.kushagre.hospital_queue_system.repository.DoctorScheduleRepository;
import com.kushagre.hospital_queue_system.service.QueueManagementService;
import com.kushagre.hospital_queue_system.service.helper.AppointmentHelperService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
@Transactional
public class QueueManagementServiceImpl
        implements QueueManagementService {

    private final AppointmentRepository appointmentRepository;

    private final AppointmentHelperService helperService;

    private final DoctorScheduleRepository doctorScheduleRepository;


    // ============================================================
    // ADVANCE QUEUE
    // ============================================================

    @Override
    public void advanceQueue(
            Doctor doctor,
            LocalDate appointmentDate
    ) {

        if (!isToday(appointmentDate)) {
            return;
        }

        /*
         * First rebalance an already waiting patient.
         *
         * Example:
         *
         * 10:00 COMPLETED
         * 10:15 EMPTY
         * 10:30 WAITING
         *
         * becomes:
         *
         * 10:00 COMPLETED
         * 10:15 WAITING
         * 10:30 EMPTY
         */
        rebalanceWaitingPatients(
                doctor,
                appointmentDate
        );

        /*
         * If somebody is already waiting or consulting,
         * do not promote another patient.
         */
        if (hasActivePatient(
                doctor,
                appointmentDate
        )) {
            return;
        }

        /*
         * Nobody is currently active.
         *
         * Promote the earliest CHECKED_IN patient.
         */
        promoteNextCheckedInPatient(
                doctor,
                appointmentDate
        );

        /*
         * The newly promoted WAITING patient may now be
         * moved into an earlier empty slot.
         */
        rebalanceWaitingPatients(
                doctor,
                appointmentDate
        );
    }


    // ============================================================
    // PROMOTE NEXT PATIENT
    // ============================================================

    @Override
    public void promoteNextPatientIfRequired(
            Doctor doctor,
            LocalDate appointmentDate
    ) {

        if (!isToday(appointmentDate)) {
            return;
        }

        rebalanceWaitingPatients(
                doctor,
                appointmentDate
        );

        if (hasActivePatient(
                doctor,
                appointmentDate
        )) {
            return;
        }

        promoteNextCheckedInPatient(
                doctor,
                appointmentDate
        );

        rebalanceWaitingPatients(
                doctor,
                appointmentDate
        );
    }


    // ============================================================
    // PROMOTE CHECKED-IN PATIENT
    // ============================================================

    private void promoteNextCheckedInPatient(
            Doctor doctor,
            LocalDate appointmentDate
    ) {

        List<Appointment> checkedInAppointments =
                appointmentRepository
                        .findByDoctorAndAppointmentDateAndStatusOrderByAppointmentTimeAsc(
                                doctor,
                                appointmentDate,
                                AppointmentStatus.CHECKED_IN
                        );

        if (checkedInAppointments.isEmpty()) {
            return;
        }

        /*
         * Earliest checked-in patient gets priority.
         */
        Appointment nextAppointment =
                checkedInAppointments.get(0);

        helperService.changeStatus(
                nextAppointment,
                AppointmentStatus.WAITING
        );
    }


    // ============================================================
    // REBALANCE WAITING PATIENTS
    // ============================================================

    private void rebalanceWaitingPatients(
            Doctor doctor,
            LocalDate appointmentDate
    ) {

        List<Appointment> waitingAppointments =
                appointmentRepository
                        .findByDoctorAndAppointmentDateAndStatusOrderByAppointmentTimeAsc(
                                doctor,
                                appointmentDate,
                                AppointmentStatus.WAITING
                        );

        if (waitingAppointments.isEmpty()) {
            return;
        }

        DoctorSchedule schedule =
                getSchedule(
                        doctor,
                        appointmentDate
                );

        if (!Boolean.TRUE.equals(
                schedule.getIsWorking()
        )) {
            return;
        }

        /*
         * All appointments for this doctor/date.
         */
        List<Appointment> allAppointments =
                appointmentRepository
                        .findByDoctorAndAppointmentDateOrderByAppointmentTimeAsc(
                                doctor,
                                appointmentDate
                        );

        /*
         * Slots occupied by appointments that should
         * continue occupying a real appointment slot.
         *
         * BOOKED
         * CHECKED_IN
         * WAITING
         * IN_CONSULTATION
         */
        Set<LocalTime> occupiedSlots =
                new HashSet<>();

        for (Appointment appointment : allAppointments) {

            if (isSlotOccupyingStatus(
                    appointment.getStatus()
            )) {

                occupiedSlots.add(
                        appointment.getAppointmentTime()
                );
            }
        }

        /*
         * We process waiting patients in appointment-time
         * order so queue priority remains deterministic.
         */
        for (Appointment waitingAppointment :
                waitingAppointments) {

            LocalTime originalTime =
                    waitingAppointment.getAppointmentTime();

            LocalTime earlierAvailableSlot =
                    findEarlierAvailableSlot(
                            schedule,
                            originalTime,
                            occupiedSlots
                    );

            if (earlierAvailableSlot == null) {
                continue;
            }

            /*
             * Free the patient's old slot first.
             */
            occupiedSlots.remove(
                    originalTime
            );

            /*
             * Move the waiting patient's appointment
             * into the earlier free slot.
             */
            waitingAppointment.setAppointmentTime(
                    earlierAvailableSlot
            );

            appointmentRepository.save(
                    waitingAppointment
            );

            /*
             * The new slot is now occupied.
             */
            occupiedSlots.add(
                    earlierAvailableSlot
            );
        }
    }


    // ============================================================
    // FIND EARLIER AVAILABLE SLOT
    // ============================================================

    private LocalTime findEarlierAvailableSlot(
            DoctorSchedule schedule,
            LocalTime currentAppointmentTime,
            Set<LocalTime> occupiedSlots
    ) {

        LocalTime currentSlot =
                schedule.getStartTime();

        LocalTime now =
                LocalTime.now();

        while (
                currentSlot.isBefore(
                        schedule.getEndTime()
                )
        ) {

            LocalTime slotEnd =
                    currentSlot.plusMinutes(
                            schedule.getSlotDurationMinutes()
                    );

            /*
             * Never create a slot outside working hours.
             */
            if (slotEnd.isAfter(
                    schedule.getEndTime()
            )) {
                break;
            }

            /*
             * We only move a waiting patient forward.
             *
             * Therefore the target slot must be:
             *
             *      BEFORE current appointment
             *      AND still in the future
             *      AND NOT occupied
             */
            if (
                    currentSlot.isBefore(
                            currentAppointmentTime
                    )
                            && currentSlot.isAfter(now)
                            && !occupiedSlots.contains(
                            currentSlot
                    )
            ) {

                return currentSlot;
            }

            currentSlot =
                    slotEnd;
        }

        return null;
    }


    // ============================================================
    // ACTIVE PATIENT
    // ============================================================

    private boolean hasActivePatient(
            Doctor doctor,
            LocalDate appointmentDate
    ) {

        return appointmentRepository
                .findByDoctorAndAppointmentDateAndStatusInOrderByAppointmentTimeAsc(
                        doctor,
                        appointmentDate,
                        List.of(
                                AppointmentStatus.WAITING,
                                AppointmentStatus.IN_CONSULTATION
                        )
                )
                .stream()
                .findAny()
                .isPresent();
    }


    // ============================================================
    // SLOT OCCUPANCY
    // ============================================================

    private boolean isSlotOccupyingStatus(
            AppointmentStatus status
    ) {

        if (status == null) {
            return false;
        }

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
    // DOCTOR SCHEDULE
    // ============================================================

    private DoctorSchedule getSchedule(
            Doctor doctor,
            LocalDate appointmentDate
    ) {

        DayOfWeek dayOfWeek =
                appointmentDate.getDayOfWeek();

        return doctorScheduleRepository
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
    }


    // ============================================================
    // TODAY
    // ============================================================

    private boolean isToday(
            LocalDate appointmentDate
    ) {

        return appointmentDate != null
                && appointmentDate.isEqual(
                LocalDate.now()
        );
    }
}