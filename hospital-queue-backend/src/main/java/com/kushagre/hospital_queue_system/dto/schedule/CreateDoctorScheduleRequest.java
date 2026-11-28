package com.kushagre.hospital_queue_system.dto.schedule;

import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalTime;

public record CreateDoctorScheduleRequest(

        @NotNull(message = "Day of week is required.")
        DayOfWeek dayOfWeek,

        @NotNull(message = "Effective-from date is required.")
        @FutureOrPresent(
                message = "Effective-from date cannot be in the past."
        )
        LocalDate effectiveFrom,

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