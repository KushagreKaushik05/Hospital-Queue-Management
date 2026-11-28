package com.kushagre.hospital_queue_system.entity;

import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.entity.enums.CancelledBy;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Entity
@Table(
        name = "appointments",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_appointment_number",
                        columnNames = "appointment_number"
                )
        },
        indexes = {
                @Index(
                        name = "idx_doctor_date",
                        columnList = "doctor_id, appointment_date"
                ),
                @Index(
                        name = "idx_patient_date",
                        columnList = "patient_id, appointment_date"
                ),
                @Index(
                        name = "idx_status",
                        columnList = "status"
                ),
                @Index(
                        name = "idx_appointment_date",
                        columnList = "appointment_date"
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Appointment extends BaseEntity {

    // ============================================================
    // IDENTITY
    // ============================================================

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    // ============================================================
    // APPOINTMENT NUMBER
    // ============================================================

    @Column(
            name = "appointment_number",
            nullable = false,
            length = 30
    )
    private String appointmentNumber;


    // ============================================================
    // DOCTOR
    // ============================================================

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "doctor_id",
            nullable = false,
            foreignKey = @ForeignKey(
                    name = "fk_appointment_doctor"
            )
    )
    private Doctor doctor;


    // ============================================================
    // PATIENT
    // ============================================================

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "patient_id",
            nullable = false,
            foreignKey = @ForeignKey(
                    name = "fk_appointment_patient"
            )
    )
    private Patient patient;


    // ============================================================
    // APPOINTMENT DATE
    // ============================================================

    @Column(
            name = "appointment_date",
            nullable = false
    )
    private LocalDate appointmentDate;


    // ============================================================
    // APPOINTMENT TIME
    // ============================================================

    @Column(
            name = "appointment_time",
            nullable = false
    )
    private LocalTime appointmentTime;


    // ============================================================
    // STATUS
    // ============================================================

    /*
     * BOOKED is the initial and confirmed appointment state.
     *
     * There is intentionally NO separate CONFIRMED state.
     *
     * Lifecycle:
     *
     * BOOKED
     *    ↓
     * CHECKED_IN
     *    ↓
     * WAITING
     *    ↓
     * IN_CONSULTATION
     *    ↓
     * COMPLETED
     *
     * Terminal states:
     *
     * CANCELLED
     * NO_SHOW
     */
    @Enumerated(EnumType.STRING)
    @Column(
            nullable = false,
            length = 30
    )
    @Builder.Default
    private AppointmentStatus status =
            AppointmentStatus.BOOKED;


    // ============================================================
    // REASON FOR VISIT
    // ============================================================

    @Column(
            name = "reason_for_visit",
            nullable = false,
            length = 500
    )
    private String reasonForVisit;


    // ============================================================
    // DOCTOR NOTES
    // ============================================================

    @Column(
            name = "doctor_notes",
            columnDefinition = "TEXT"
    )
    private String doctorNotes;


    // ============================================================
    // CANCELLATION
    // ============================================================

    @Column(
            name = "cancellation_reason",
            length = 500
    )
    private String cancellationReason;

    @Enumerated(EnumType.STRING)
    @Column(
            name = "cancelled_by",
            length = 20
    )
    private CancelledBy cancelledBy;


    // ============================================================
    // STATUS TIMESTAMP
    // ============================================================

    /*
     * Tracks when the appointment entered its current status.
     *
     * BOOKED:
     *      initialized when the appointment is created.
     *
     * Later transitions:
     *      updated by AppointmentHelperService.changeStatus()
     */
    @Column(name = "status_updated_at")
    @Builder.Default
    private LocalDateTime statusUpdatedAt =
            LocalDateTime.now();
}