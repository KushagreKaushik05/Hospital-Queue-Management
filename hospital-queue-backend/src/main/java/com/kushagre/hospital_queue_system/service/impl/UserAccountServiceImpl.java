package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.repository.UserRepository;
import com.kushagre.hospital_queue_system.service.UserAccountService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserAccountServiceImpl
        implements UserAccountService {

    private final UserRepository userRepository;


    // ============================================================
    // DEACTIVATE ACCOUNT
    // ============================================================

    @Override
    @Transactional
    public void deactivateAccount(
            User user
    ) {

        if (user == null) {
            throw new IllegalArgumentException(
                    "User cannot be null."
            );
        }

        if (
                user.getAccountStatus()
                        == AccountStatus.INACTIVE
        ) {
            return;
        }

        user.setAccountStatus(
                AccountStatus.INACTIVE
        );

        userRepository.save(user);
    }


    // ============================================================
    // REACTIVATE ACCOUNT
    // ============================================================

    @Override
    @Transactional
    public void reactivateAccount(
            User user
    ) {

        if (user == null) {
            throw new IllegalArgumentException(
                    "User cannot be null."
            );
        }

        if (
                user.getAccountStatus()
                        == AccountStatus.ACTIVE
        ) {
            return;
        }

        user.setAccountStatus(
                AccountStatus.ACTIVE
        );

        userRepository.save(user);
    }
}