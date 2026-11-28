package com.kushagre.hospital_queue_system.repository;

import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {


    // ============================================================
    // BASIC QUERIES
    // ============================================================
    boolean existsByAppointmentNumber(
            String appointmentNumber
    );

    Optional<Appointment> findByAppointmentNumber(
            String appointmentNumber
    );

    List<Appointment> findByPatient(
            Patient patient
    );

    List<Appointment> findByDoctor(
            Doctor doctor
    );


    // ============================================================
    // NOTIFICATION QUERY
    // ============================================================

    /*
     * Used by notification/event processing.
     *
     * Kept separate from findByAppointmentNumber() so existing
     * notification functionality is not broken.
     */
    @Query("""
        SELECT a
        FROM Appointment a
        JOIN FETCH a.patient p
        JOIN FETCH p.user
        JOIN FETCH a.doctor d
        JOIN FETCH d.user
        WHERE a.appointmentNumber = :appointmentNumber
        """)
    Optional<Appointment> findByAppointmentNumberForNotification(
            @Param("appointmentNumber")
            String appointmentNumber
    );


    // ============================================================
    // PATIENT APPOINTMENT QUERIES
    // ============================================================

    List<Appointment>
    findByPatientOrderByAppointmentDateDescAppointmentTimeDesc(
            Patient patient
    );

    List<Appointment>
    findByPatientAndStatusOrderByAppointmentDateDescAppointmentTimeDesc(
            Patient patient,
            AppointmentStatus status
    );


    // ============================================================
    // DOCTOR APPOINTMENT QUERIES
    // ============================================================

    List<Appointment>
    findByDoctorAndAppointmentDateOrderByAppointmentTimeAsc(
            Doctor doctor,
            LocalDate appointmentDate
    );

    List<Appointment>
    findByDoctorAndStatusOrderByAppointmentDateAscAppointmentTimeAsc(
            Doctor doctor,
            AppointmentStatus status
    );


    // ============================================================
    // DOCTOR + DATE + STATUS
    // ============================================================

    List<Appointment>
    findByDoctorAndAppointmentDateAndStatusOrderByAppointmentTimeAsc(
            Doctor doctor,
            LocalDate appointmentDate,
            AppointmentStatus status
    );


    // ============================================================
    // DOCTOR + DATE + MULTIPLE STATUSES
    // ============================================================

    List<Appointment>
    findByDoctorAndAppointmentDateAndStatusInOrderByAppointmentTimeAsc(
            Doctor doctor,
            LocalDate appointmentDate,
            List<AppointmentStatus> statuses
    );

    List<Appointment>
    findByDoctorOrderByAppointmentDateAscAppointmentTimeAsc(
            Doctor doctor
    );

    // ============================================================
    // DATE / STATUS QUERIES
    // ============================================================

    List<Appointment> findByAppointmentDate(
            LocalDate appointmentDate
    );

    List<Appointment> findByStatus(
            AppointmentStatus status
    );

    List<Appointment> findByAppointmentDateOrderByAppointmentTimeAsc(
            LocalDate appointmentDate
    );

    List<Appointment>
    findByAppointmentDateAndStatusOrderByAppointmentTimeAsc(
            LocalDate appointmentDate,
            AppointmentStatus status
    );

    List<Appointment>
    findByStatusOrderByAppointmentDateAscAppointmentTimeAsc(
            AppointmentStatus status
    );


    // ============================================================
    // PATIENT + DATE
    // ============================================================

    List<Appointment>
    findByPatientAndStatusInOrderByAppointmentDateDescAppointmentTimeDesc(
            Patient patient,
            List<AppointmentStatus> statuses
    );

    List<Appointment> findByPatientAndAppointmentDate(
            Patient patient,
            LocalDate appointmentDate
    );


    // ============================================================
    // DOCTOR + DATE
    // ============================================================

    List<Appointment> findByDoctorAndAppointmentDate(
            Doctor doctor,
            LocalDate appointmentDate
    );


    // ============================================================
    // PAGINATED ADMIN QUERIES
    // ============================================================

    Page<Appointment>
    findAllByOrderByAppointmentDateAscAppointmentTimeAsc(
            Pageable pageable
    );

    Page<Appointment> findByAppointmentDate(
            LocalDate appointmentDate,
            Pageable pageable
    );

    Page<Appointment> findByStatus(
            AppointmentStatus status,
            Pageable pageable
    );

    Page<Appointment> findByDoctor(
            Doctor doctor,
            Pageable pageable
    );

    Page<Appointment> findByPatient(
            Patient patient,
            Pageable pageable
    );

    Page<Appointment> findByDoctorAndAppointmentDate(
            Doctor doctor,
            LocalDate appointmentDate,
            Pageable pageable
    );

    Page<Appointment> findByPatientAndAppointmentDate(
            Patient patient,
            LocalDate appointmentDate,
            Pageable pageable
    );


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Query("""
            SELECT a
            FROM Appointment a
            JOIN a.doctor d
            JOIN d.user du
            JOIN a.patient p
            JOIN p.user pu

            WHERE

                (
                    :search IS NULL
                    OR :search = ''

                    OR LOWER(a.appointmentNumber)
                        LIKE LOWER(CONCAT('%', :search, '%'))

                    OR LOWER(du.fullName)
                        LIKE LOWER(CONCAT('%', :search, '%'))

                    OR LOWER(du.email)
                        LIKE LOWER(CONCAT('%', :search, '%'))

                    OR LOWER(pu.fullName)
                        LIKE LOWER(CONCAT('%', :search, '%'))

                    OR LOWER(pu.email)
                        LIKE LOWER(CONCAT('%', :search, '%'))

                    OR LOWER(CAST(a.status AS string))
                        LIKE LOWER(CONCAT('%', :search, '%'))
                )

                AND (
                    :date IS NULL
                    OR a.appointmentDate = :date
                )

                AND (
                    :status IS NULL
                    OR a.status = :status
                )

                AND (
                    :doctorId IS NULL
                    OR d.id = :doctorId
                )

                AND (
                    :patientId IS NULL
                    OR p.id = :patientId
                )

            """)
    Page<Appointment> searchAppointments(

            @Param("search")
            String search,

            @Param("date")
            LocalDate date,

            @Param("status")
            AppointmentStatus status,

            @Param("doctorId")
            Long doctorId,

            @Param("patientId")
            Long patientId,

            Pageable pageable
    );


    // ============================================================
    // STATISTICS
    // ============================================================

    long countByAppointmentDate(
            LocalDate appointmentDate
    );

    long countByStatus(
            AppointmentStatus status
    );



}