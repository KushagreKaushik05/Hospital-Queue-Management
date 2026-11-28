package com.kushagre.hospital_queue_system.service.generator;

import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.exception.InvalidEmployeeIdFormatException;
import com.kushagre.hospital_queue_system.repository.DoctorRepository;
import com.kushagre.hospital_queue_system.repository.ReceptionistRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class EmployeeIdGeneratorServiceImpl
        implements EmployeeIdGeneratorService {

    private final DoctorRepository doctorRepository;
    private final ReceptionistRepository receptionistRepository;


    @Override
    public String generateDoctorEmployeeId() {

        Optional<Doctor> lastDoctor =
                doctorRepository.findTopByOrderByIdDesc();

        if (lastDoctor.isEmpty()) {
            return "DOC001";
        }

        String lastEmployeeId = lastDoctor.get().getEmployeeId();

        if (!lastEmployeeId.matches("^DOC\\d{3}$")) {
            throw new InvalidEmployeeIdFormatException(
                    "Invalid employee ID format found in database: "
                            + lastEmployeeId
            );
        }

        try {

            int number = Integer.parseInt(lastEmployeeId.substring(3));

            return String.format("DOC%03d", number + 1);

        } catch (NumberFormatException ex) {

            throw new InvalidEmployeeIdFormatException(
                    "Unable to generate next employee ID from: "
                            + lastEmployeeId
            );
        }
    }
    @Override
    public String generateReceptionistEmployeeId() {

        return receptionistRepository
                .findTopByOrderByIdDesc()
                .map(receptionist -> {

                    int next =
                            Integer.parseInt(
                                    receptionist.getEmployeeId().substring(3)
                            ) + 1;

                    return String.format("REC%04d", next);

                })
                .orElse("REC0001");
    }
}