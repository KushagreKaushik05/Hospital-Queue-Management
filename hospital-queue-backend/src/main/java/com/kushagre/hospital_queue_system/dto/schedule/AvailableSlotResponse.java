package com.kushagre.hospital_queue_system.dto.schedule;

import java.time.LocalTime;

public record AvailableSlotResponse(

        LocalTime startTime,

        LocalTime endTime

) {
}