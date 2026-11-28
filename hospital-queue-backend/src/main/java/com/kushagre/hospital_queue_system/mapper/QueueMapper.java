package com.kushagre.hospital_queue_system.mapper;

import com.kushagre.hospital_queue_system.dto.appointments.QueueResponse;
import com.kushagre.hospital_queue_system.entity.Appointment;
import org.springframework.stereotype.Component;

@Component
public class QueueMapper {

    public QueueResponse toResponse(
            Appointment appointment,
            int queuePosition,
            long estimatedWaitingMinutes
    ) {

        return QueueResponse.builder()

                .appointmentNumber(
                        appointment.getAppointmentNumber()
                )

                .patientId(
                        appointment.getPatient().getId()
                )

                .patientName(
                        appointment.getPatient()
                                .getUser()
                                .getFullName()
                )

                .queuePosition(
                        queuePosition
                )

                .appointmentTime(
                        appointment.getAppointmentTime()
                )

                .estimatedWaitingMinutes(
                        estimatedWaitingMinutes
                )

                .reasonForVisit(
                        appointment.getReasonForVisit()
                )

                .build();
    }
}