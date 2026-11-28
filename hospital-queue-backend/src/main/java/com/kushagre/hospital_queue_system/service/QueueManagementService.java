package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.entity.Doctor;

import java.time.LocalDate;

public interface QueueManagementService {

    /**
     * Advances and rebalances the doctor's queue.
     *
     * Queue is scoped to:
     *
     *      Doctor + Appointment Date
     *
     * The method:
     *
     * 1. Promotes the next CHECKED_IN patient.
     * 2. Moves WAITING patients into earlier empty slots.
     * 3. Leaves BOOKED patients in their original slots.
     */
    void advanceQueue(
            Doctor doctor,
            LocalDate appointmentDate
    );


    /**
     * Promotes the next patient when no active
     * WAITING / IN_CONSULTATION patient exists.
     */
    void promoteNextPatientIfRequired(
            Doctor doctor,
            LocalDate appointmentDate
    );
}