package com.kushagre.hospital_queue_system.service.helper;

import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.enums.AccountStatus;
import com.kushagre.hospital_queue_system.exception.ResourceNotFoundException;
import com.kushagre.hospital_queue_system.repository.DoctorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class DoctorHelperService {

    private final DoctorRepository doctorRepository;

    public Doctor getDoctorOrThrow(
            Long doctorId
    ) {

        return doctorRepository
                .findById(doctorId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Doctor not found."
                        )
                );
    }

    public Doctor getActiveDoctorOrThrow(
            Long doctorId
    ) {

        return doctorRepository
                .findByIdAndUserAccountStatus(
                        doctorId,
                        AccountStatus.ACTIVE
                )
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Doctor not found."
                        )
                );
    }
}