package com.kushagre.hospital_queue_system.repository;

import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.Department;
import com.kushagre.hospital_queue_system.entity.enums.Specialization;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface DoctorRepository
        extends JpaRepository<Doctor, Long> {

    Optional<Doctor> findByEmployeeId(
            String employeeId
    );

    boolean existsByEmployeeId(
            String employeeId
    );

    List<Doctor> findBySpecialization(
            Specialization specialization
    );

    List<Doctor> findByDepartment(
            Department department
    );

    Optional<Doctor> findByUser(
            User user
    );

    Optional<Doctor> findTopByOrderByIdDesc();

    List<Doctor> findByUserAccountStatus(
            AccountStatus accountStatus
    );

    Page<Doctor> findByUserAccountStatus(
            AccountStatus accountStatus,
            Pageable pageable
    );

    Optional<Doctor> findByIdAndUserAccountStatus(
            Long id,
            AccountStatus accountStatus
    );

    long countByUserAccountStatus(
            AccountStatus accountStatus
    );


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Query("""
            SELECT d
            FROM Doctor d
            JOIN d.user u
            WHERE u.accountStatus = :accountStatus

            AND (
                    :search IS NULL
                    OR :search = ''
                    OR LOWER(u.fullName) LIKE LOWER(CONCAT('%', :search, '%'))
                    OR LOWER(d.employeeId) LIKE LOWER(CONCAT('%', :search, '%'))
                    OR LOWER(d.qualification) LIKE LOWER(CONCAT('%', :search, '%'))
            )

            AND (
                    :department IS NULL
                    OR d.department = :department
            )

            AND (
                    :specialization IS NULL
                    OR d.specialization = :specialization
            )
            """)
    Page<Doctor> searchDoctors(
            @Param("search")
            String search,

            @Param("department")
            Department department,

            @Param("specialization")
            Specialization specialization,

            @Param("accountStatus")
            AccountStatus accountStatus,

            Pageable pageable
    );
}