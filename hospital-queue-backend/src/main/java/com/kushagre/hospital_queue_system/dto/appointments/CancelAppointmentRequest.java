package com.kushagre.hospital_queue_system.dto.appointments;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CancelAppointmentRequest {

    @NotBlank(message = "Cancellation reason is required.")
    private String cancellationReason;

}