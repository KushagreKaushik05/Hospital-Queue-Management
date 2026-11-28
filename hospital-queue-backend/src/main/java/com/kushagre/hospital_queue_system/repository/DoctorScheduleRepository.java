package com.kushagre.hospital_queue_system.repository;

import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.DoctorSchedule;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface DoctorScheduleRepository
        extends JpaRepository<DoctorSchedule, Long> {

    Optional<DoctorSchedule>
    findByDoctorAndDayOfWeekAndEffectiveFrom(
            Doctor doctor,
            DayOfWeek dayOfWeek,
            LocalDate effectiveFrom
    );

    List<DoctorSchedule>
    findByDoctorAndDayOfWeekAndEffectiveFromLessThanEqualOrderByEffectiveFromDesc(
            Doctor doctor,
            DayOfWeek dayOfWeek,
            LocalDate date
    );

    List<DoctorSchedule>
    findByDoctorOrderByDayOfWeekAscEffectiveFromDesc(
            Doctor doctor
    );

    boolean existsByDoctorAndDayOfWeekAndEffectiveFrom(
            Doctor doctor,
            DayOfWeek dayOfWeek,
            LocalDate effectiveFrom
    );

    void deleteByDoctor(Doctor doctor);
}