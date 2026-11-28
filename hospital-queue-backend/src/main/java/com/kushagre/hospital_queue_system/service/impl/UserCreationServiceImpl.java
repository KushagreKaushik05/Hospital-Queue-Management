package com.kushagre.hospital_queue_system.service.impl;

import com.kushagre.hospital_queue_system.dto.internal.UserCreationRequest;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.exception.PhoneAlreadyExistsException;
import com.kushagre.hospital_queue_system.exception.UserAlreadyExistsException;
import com.kushagre.hospital_queue_system.repository.UserRepository;
import com.kushagre.hospital_queue_system.service.UserCreationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class UserCreationServiceImpl implements UserCreationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public User createUser(UserCreationRequest request) {

        validateUniqueUser(request.getEmail(), request.getPhone());

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(request.getRole())
                .accountStatus(AccountStatus.ACTIVE)
                .build();

        return userRepository.save(user);
    }

    private void validateUniqueUser(String email, String phone) {

        if (userRepository.existsByEmail(email)) {
            throw new UserAlreadyExistsException();
        }

        if (userRepository.existsByPhone(phone)) {
            throw new PhoneAlreadyExistsException();
        }
    }
}