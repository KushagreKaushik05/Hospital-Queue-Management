package com.kushagre.hospital_queue_system.notification.service;

import com.kushagre.hospital_queue_system.dto.notification.EmailRequest;
import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;

public interface EmailTemplateService {

    EmailRequest buildAppointmentBookedEmail(Appointment appointment);
    EmailRequest buildAppointmentCancelledEmail(Appointment appointment);
    EmailRequest buildAppointmentStatusChangedEmail(Appointment appointment, AppointmentStatus previousStatus, AppointmentStatus newStatus);
}