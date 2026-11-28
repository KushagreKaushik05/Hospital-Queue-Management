package com.kushagre.hospital_queue_system.dto.appointments;

import lombok.Builder;
import lombok.Data;

import java.time.LocalTime;

@Data
@Builder
public class QueueResponse {

    private String appointmentNumber;

    private Long patientId;

    private String patientName;

    private int queuePosition;

    private LocalTime appointmentTime;

    private long estimatedWaitingMinutes;

    private String reasonForVisit;
}