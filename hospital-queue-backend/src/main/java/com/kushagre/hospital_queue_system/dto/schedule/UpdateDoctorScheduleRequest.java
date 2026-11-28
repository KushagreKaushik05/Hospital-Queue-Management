package com.kushagre.hospital_queue_system.dto.schedule;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.time.LocalTime;

public record UpdateDoctorScheduleRequest(

        @NotNull(message = "Start time is required.")
        LocalTime startTime,

        @NotNull(message = "End time is required.")
        LocalTime endTime,

        @NotNull(message = "Slot duration is required.")
        @Min(
                value = 5,
                message = "Slot duration must be at least 5 minutes."
        )
        @Max(
                value = 120,
                message = "Slot duration cannot exceed 120 minutes."
        )
        Integer slotDurationMinutes,

        @NotNull(message = "Working status is required.")
        Boolean isWorking

) {
}