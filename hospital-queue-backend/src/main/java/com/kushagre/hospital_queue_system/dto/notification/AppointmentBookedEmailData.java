package com.kushagre.hospital_queue_system.dto.notification;

import lombok.Builder;
import lombok.Getter;

@Getter
@Builder
public class AppointmentBookedEmailData {

    private String patientName;

    private String doctorName;

    private String appointmentNumber;

    private String appointmentDate;

    private String appointmentTime;
}