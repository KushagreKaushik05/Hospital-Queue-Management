package com.kushagre.hospital_queue_system.mapper;

import com.kushagre.hospital_queue_system.dto.schedule.CreateDoctorScheduleRequest;
import com.kushagre.hospital_queue_system.dto.schedule.DoctorScheduleResponse;
import com.kushagre.hospital_queue_system.dto.schedule.UpdateDoctorScheduleRequest;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.DoctorSchedule;
import org.springframework.stereotype.Component;

@Component
public class DoctorScheduleMapper {

    public DoctorSchedule toEntity(
            CreateDoctorScheduleRequest request,
            Doctor doctor
    ) {

        return DoctorSchedule.builder()
                .doctor(doctor)
                .dayOfWeek(request.dayOfWeek())
                .effectiveFrom(request.effectiveFrom())
                .startTime(request.startTime())
                .endTime(request.endTime())
                .slotDurationMinutes(
                        request.slotDurationMinutes()
                )
                .isWorking(
                        request.isWorking()
                )
                .build();
    }


    public void updateEntity(
            DoctorSchedule schedule,
            UpdateDoctorScheduleRequest request
    ) {

        schedule.setStartTime(
                request.startTime()
        );

        schedule.setEndTime(
                request.endTime()
        );

        schedule.setSlotDurationMinutes(
                request.slotDurationMinutes()
        );

        schedule.setIsWorking(
                request.isWorking()
        );
    }


    public DoctorScheduleResponse toResponse(
            DoctorSchedule schedule
    ) {

        return new DoctorScheduleResponse(
                schedule.getId(),
                schedule.getDoctor().getId(),
                schedule.getDoctor().getUser().getFullName(),
                schedule.getDayOfWeek(),
                schedule.getEffectiveFrom(),
                schedule.getStartTime(),
                schedule.getEndTime(),
                schedule.getSlotDurationMinutes(),
                schedule.getIsWorking()
        );
    }
}