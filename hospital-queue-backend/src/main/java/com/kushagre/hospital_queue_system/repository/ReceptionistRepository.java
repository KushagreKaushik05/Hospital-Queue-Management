
        package com.kushagre.hospital_queue_system.repository;

import com.kushagre.hospital_queue_system.entity.Receptionist;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.Optional;

public interface ReceptionistRepository
        extends JpaRepository<Receptionist, Long> {

    // ============================================================
    // BASIC QUERIES
    // ============================================================

    Optional<Receptionist> findByUser(
            User user
    );

    Optional<Receptionist> findByEmployeeId(
            String employeeId
    );

    boolean existsByUser(
            User user
    );

    boolean existsByEmployeeId(
            String employeeId
    );

    Optional<Receptionist> findTopByOrderByIdDesc();


    // ============================================================
    // ACTIVE RECEPTIONIST BY ID
    // ============================================================

    Optional<Receptionist> findByIdAndUserAccountStatus(
            Long id,
            AccountStatus accountStatus
    );


    // ============================================================
    // PAGINATED RECEPTIONISTS BY ACCOUNT STATUS
    // ============================================================

    Page<Receptionist> findByUserAccountStatus(
            AccountStatus accountStatus,
            Pageable pageable
    );


    // ============================================================
    // SEARCH + FILTER + PAGINATION
    // ============================================================

    @Query("""
            SELECT r
            FROM Receptionist r
            JOIN r.user u

            WHERE
                (
                    :search IS NULL
                    OR :search = ''

                    OR CAST(u.fullName AS string)
                        LIKE CONCAT('%', :search, '%')

                    OR CAST(u.email AS string)
                        LIKE CONCAT('%', :search, '%')

                    OR CAST(u.phone AS string)
                        LIKE CONCAT('%', :search, '%')

                    OR CAST(r.employeeId AS string)
                        LIKE CONCAT('%', :search, '%')

                    OR CAST(r.department AS string)
                        LIKE CONCAT('%', :search, '%')

                    OR CAST(r.counterNumber AS string)
                        LIKE CONCAT('%', :search, '%')
                )

                AND (
                    :department IS NULL
                    OR r.department = :department
                )

                AND (
                    :counterNumber IS NULL
                    OR r.counterNumber = :counterNumber
                )

                AND (
                    :accountStatus IS NULL
                    OR u.accountStatus = :accountStatus
                )
            """)
    Page<Receptionist> searchReceptionists(

            @Param("search")
            String search,

            @Param("department")
            String department,

            @Param("counterNumber")
            String counterNumber,

            @Param("accountStatus")
            AccountStatus accountStatus,

            Pageable pageable
    );
}
