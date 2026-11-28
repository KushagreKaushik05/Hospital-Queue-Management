package com.kushagre.hospital_queue_system.mapper;

import com.kushagre.hospital_queue_system.dto.admin.AdminAppointmentResponse;
import com.kushagre.hospital_queue_system.entity.Appointment;
import org.springframework.stereotype.Component;

@Component
public class AdminAppointmentMapper {

    public AdminAppointmentResponse toResponse(
            Appointment appointment
    ) {

        return AdminAppointmentResponse.builder()
                .appointmentNumber(
                        appointment.getAppointmentNumber()
                )
                .doctorId(
                        appointment.getDoctor().getId()
                )
                .doctorName(
                        appointment.getDoctor()
                                .getUser()
                                .getFullName()
                )
                .patientId(
                        appointment.getPatient().getId()
                )
                .patientName(
                        appointment.getPatient()
                                .getUser()
                                .getFullName()
                )
                .appointmentDate(
                        appointment.getAppointmentDate()
                )
                .appointmentTime(
                        appointment.getAppointmentTime()
                )
                .status(
                        appointment.getStatus()
                )
                .reasonForVisit(
                        appointment.getReasonForVisit()
                )
                .doctorNotes(
                        appointment.getDoctorNotes()
                )
                .build();

    }

}