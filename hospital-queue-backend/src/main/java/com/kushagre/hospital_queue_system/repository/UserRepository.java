package com.kushagre.hospital_queue_system.repository;

import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.entity.enums.Role;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface UserRepository
        extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    Optional<User> findByPhone(String phone);

    boolean existsByEmail(String email);

    boolean existsByPhone(String phone);

    Optional<User> findByEmailAndAccountStatus(
            String email,
            AccountStatus accountStatus
    );

    List<User> findByAccountStatus(
            AccountStatus accountStatus
    );

    Page<User> findByAccountStatus(
            AccountStatus accountStatus,
            Pageable pageable
    );

    Optional<User> findByIdAndAccountStatus(
            Long id,
            AccountStatus accountStatus
    );
    @Query("""
            SELECT u
            FROM User u
            WHERE

                (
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
                    :role IS NULL
                    OR u.role = :role
                )

                AND (
                    :accountStatus IS NULL
                    OR u.accountStatus = :accountStatus
                )
            """)
    Page<User> searchUsers(

            @Param("search")
            String search,

            @Param("role")
            Role role,

            @Param("accountStatus")
            AccountStatus accountStatus,

            Pageable pageable
    );
}