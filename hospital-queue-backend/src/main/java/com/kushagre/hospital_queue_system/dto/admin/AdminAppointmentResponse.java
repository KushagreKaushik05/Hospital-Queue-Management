package com.kushagre.hospital_queue_system.dto.admin;

import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import lombok.Builder;
import lombok.Data;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@Builder
public class AdminAppointmentResponse {

    private String appointmentNumber;

    private Long doctorId;

    private String doctorName;

    private Long patientId;

    private String patientName;

    private LocalDate appointmentDate;

    private LocalTime appointmentTime;

    private AppointmentStatus status;

    private String reasonForVisit;

    private String doctorNotes;

}