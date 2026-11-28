package com.kushagre.hospital_queue_system.service.generator;

import com.kushagre.hospital_queue_system.exception.AppointmentNumberGenerationException;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.UUID;


@Service
@RequiredArgsConstructor
public class AppointmentNumberGeneratorImpl implements AppointmentNumberGenerator {
    private static final int MAX_GENERATION_ATTEMPTS = 5;
    private static final DateTimeFormatter DATE_FORMATTER =
            DateTimeFormatter.BASIC_ISO_DATE;

    private final AppointmentRepository appointmentRepository;

    @Override
    public String generate() {

        for (int attempt = 0; attempt < MAX_GENERATION_ATTEMPTS; attempt++) {

            String appointmentNumber = createAppointmentNumber();

            if (!appointmentRepository.existsByAppointmentNumber(appointmentNumber)) {
                return appointmentNumber;
            }
        }

        throw new AppointmentNumberGenerationException();
    }

    private String createAppointmentNumber() {

        String datePart = LocalDate.now().format(DATE_FORMATTER);

        String randomPart = UUID.randomUUID()
                .toString()
                .replace("-", "")
                .substring(0, 6)
                .toUpperCase();

        return "APT-" + datePart + "-" + randomPart;
    }
}