package com.kushagre.hospital_queue_system.service;

import com.kushagre.hospital_queue_system.dto.schedule.AvailableSlotResponse;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

public interface SlotService {

    List<AvailableSlotResponse> getAvailableSlots(
            Long doctorId,
            LocalDate appointmentDate
    );

    boolean isSlotAvailable(
            Long doctorId,
            LocalDate appointmentDate,
            LocalTime appointmentTime
    );

}