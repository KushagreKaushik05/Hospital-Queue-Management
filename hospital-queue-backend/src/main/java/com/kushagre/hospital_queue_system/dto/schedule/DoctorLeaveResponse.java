package com.kushagre.hospital_queue_system.dto.schedule;
import java.time.LocalDate;

public record DoctorLeaveResponse(

        Long id,

        Long doctorId,

        String doctorName,

        LocalDate leaveDate,

        String reason
) {
}