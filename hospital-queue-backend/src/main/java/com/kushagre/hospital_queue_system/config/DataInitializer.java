package com.kushagre.hospital_queue_system.config;

import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.Role;
import com.kushagre.hospital_queue_system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {

        if (userRepository.existsByEmail("admin@hospital.com")) {
            return;
        }

        User admin = User.builder()
                .fullName("System Administrator")
                .email("admin@hospital.com")
                .password(passwordEncoder.encode("Admin@123"))
                .phone("9999999999")
                .role(Role.ADMIN)
                .build();

        userRepository.save(admin);

        System.out.println("Default ADMIN created.");
    }
}