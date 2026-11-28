package com.kushagre.hospital_queue_system.service.helper;

import com.kushagre.hospital_queue_system.entity.Receptionist;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.repository.ReceptionistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ReceptionistHelperService {

    private final ReceptionistRepository receptionistRepository;

    public Receptionist getReceptionistOrThrow(Long id) {

        return receptionistRepository
                .findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Receptionist not found."
                        ));
    }

    public Receptionist getReceptionistOrThrow(User user) {

        return receptionistRepository
                .findByUser(user)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Receptionist profile not found."
                        ));
    }

}