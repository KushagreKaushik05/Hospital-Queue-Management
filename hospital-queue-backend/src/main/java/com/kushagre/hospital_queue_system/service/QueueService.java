package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.appointments.QueueResponse;

import java.time.LocalDate;
import java.util.List;

public interface QueueService {

    List<QueueResponse> getDoctorQueue(
            LocalDate appointmentDate
    );

    QueueResponse getMyQueuePosition();

    void advanceQueue(
            Long doctorId,
            LocalDate appointmentDate
    );
}