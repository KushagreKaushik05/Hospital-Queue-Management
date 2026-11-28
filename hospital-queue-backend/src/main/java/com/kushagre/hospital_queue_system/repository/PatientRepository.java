package com.kushagre.hospital_queue_system.repository;

import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.BloodGroup;
import com.kushagre.hospital_queue_system.entity.enums.Gender;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface PatientRepository
        extends JpaRepository<Patient, Long> {

    Optional<Patient> findByUser(
            User user
    );

    boolean existsByUser(
            User user
    );

    List<Patient> findByUserAccountStatus(
            AccountStatus accountStatus
    );

    Optional<Patient> findByIdAndUserAccountStatus(
            Long id,
            AccountStatus accountStatus
    );

    Page<Patient> findByUserAccountStatus(
            AccountStatus accountStatus,
            Pageable pageable
    );

    long countByUserAccountStatus(
            AccountStatus accountStatus
    );


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Query("""
            SELECT p
            FROM Patient p
            JOIN p.user u
            WHERE u.accountStatus = :accountStatus

            AND (
                    :search IS NULL
                    OR :search = ''
                    OR LOWER(u.fullName)
                        LIKE LOWER(CONCAT('%', :search, '%'))
                    OR LOWER(u.email)
                        LIKE LOWER(CONCAT('%', :search, '%'))
                    OR LOWER(u.phone)
                        LIKE LOWER(CONCAT('%', :search, '%'))
            )

            AND (
                    :gender IS NULL
                    OR p.gender = :gender
            )

            AND (
                    :bloodGroup IS NULL
                    OR p.bloodGroup = :bloodGroup
            )
            """)
    Page<Patient> searchPatients(
            @Param("search")
            String search,

            @Param("gender")
            Gender gender,

            @Param("bloodGroup")
            BloodGroup bloodGroup,

            @Param("accountStatus")
            AccountStatus accountStatus,

            Pageable pageable
    );
}