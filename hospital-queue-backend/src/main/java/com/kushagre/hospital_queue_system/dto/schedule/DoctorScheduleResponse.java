package com.kushagre.hospital_queue_system.dto.schedule;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalTime;

public record DoctorScheduleResponse(

        Long id,

        Long doctorId,

        String doctorName,

        DayOfWeek dayOfWeek,

        LocalDate effectiveFrom,

        LocalTime startTime,

        LocalTime endTime,

        Integer slotDurationMinutes,

        Boolean isWorking

) {
}