package com.kushagre.hospital_queue_system.repository;

import com.kushagre.hospital_queue_system.entity.Admin;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface AdminRepository
        extends JpaRepository<Admin, Long> {

    // ============================================================
    // BASIC
    // ============================================================

    Optional<Admin> findByUser(
            User user
    );

    Optional<Admin> findByEmployeeId(
            String employeeId
    );

    boolean existsByEmployeeId(
            String employeeId
    );

    boolean existsByUser(
            User user
    );


    // ============================================================
    // ACCOUNT STATUS
    // ============================================================

    Optional<Admin> findByIdAndUserAccountStatus(
            Long id,
            AccountStatus accountStatus
    );


    // ============================================================
    // EMPLOYEE ID GENERATION
    // ============================================================

    Optional<Admin> findTopByOrderByIdDesc();
}