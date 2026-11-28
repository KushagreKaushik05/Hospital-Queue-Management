package com.kushagre.hospital_queue_system.service.helper;

import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.User;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class PatientHelperService {

    private final PatientRepository patientRepository;

    public Patient getPatientOrThrow(
            Long patientId
    ) {

        return patientRepository
                .findById(patientId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Patient not found."
                        )
                );
    }

    public Patient getPatientOrThrow(
            User user
    ) {

        return patientRepository
                .findByUser(user)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Patient profile not found."
                        )
                );
    }
}