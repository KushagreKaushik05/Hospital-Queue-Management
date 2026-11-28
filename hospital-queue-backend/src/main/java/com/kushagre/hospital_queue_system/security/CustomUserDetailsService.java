package com.kushagre.hospital_queue_system.security;

import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepository userRepository;

    @Override
    public UserDetails loadUserByUsername(String email)
            throws UsernameNotFoundException {

        return userRepository
                .findByEmailAndAccountStatus(email, AccountStatus.ACTIVE)
                .orElseThrow(() ->
                        new UsernameNotFoundException(
                                "User not found or account is inactive."
                        ));
    }
}