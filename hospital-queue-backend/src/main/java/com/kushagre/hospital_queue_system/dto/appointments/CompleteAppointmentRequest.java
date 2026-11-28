package com.kushagre.hospital_queue_system.dto.appointments;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CompleteAppointmentRequest {

    @NotBlank(message = "Doctor notes are required.")
    private String doctorNotes;

}