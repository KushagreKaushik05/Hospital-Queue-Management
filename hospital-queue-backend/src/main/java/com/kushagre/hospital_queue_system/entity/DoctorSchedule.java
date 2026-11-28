package com.kushagre.hospital_queue_system.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalTime;

@Entity
@Table(
        name = "doctor_schedules",
        uniqueConstraints = {
                @UniqueConstraint(
                        name = "uk_doctor_day_effective_from",
                        columnNames = {
                                "doctor_id",
                                "day_of_week",
                                "effective_from"
                        }
                )
        }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DoctorSchedule {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(
            name = "doctor_id",
            nullable = false
    )
    private Doctor doctor;

    @Enumerated(EnumType.STRING)
    @Column(
            name = "day_of_week",
            nullable = false,
            length = 15
    )
    private DayOfWeek dayOfWeek;

    /**
     * First calendar date on which this
     * schedule version becomes effective.
     *
     * Example:
     *
     * MONDAY + 2026-08-17
     *
     * means this version applies from
     * Monday 17 August 2026 onward until
     * another Monday version becomes effective.
     */
    @Column(
            name = "effective_from",
            nullable = false
    )
    private LocalDate effectiveFrom;

    @Column(
            name = "start_time",
            nullable = false
    )
    private LocalTime startTime;

    @Column(
            name = "end_time",
            nullable = false
    )
    private LocalTime endTime;

    @Column(
            name = "slot_duration_minutes",
            nullable = false
    )
    private Integer slotDurationMinutes;

    @Column(
            name = "is_working",
            nullable = false
    )
    @Builder.Default
    private Boolean isWorking = true;
}