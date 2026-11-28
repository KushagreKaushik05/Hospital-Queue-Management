package com.kushagre.hospital_queue_system.repository;

import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.DoctorLeave;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface DoctorLeaveRepository extends JpaRepository<DoctorLeave, Long> {

    Optional<DoctorLeave> findByDoctorAndLeaveDate(
            Doctor doctor,
            LocalDate leaveDate
    );

    List<DoctorLeave> findByDoctorOrderByLeaveDateAsc(Doctor doctor);

    boolean existsByDoctorAndLeaveDate(
            Doctor doctor,
            LocalDate leaveDate
    );

    void deleteByDoctorAndLeaveDate(
            Doctor doctor,
            LocalDate leaveDate
    );

    boolean existsByDoctorAndLeaveDateBetween(
            Doctor doctor,
            LocalDate startDate,
            LocalDate endDate
    );

}