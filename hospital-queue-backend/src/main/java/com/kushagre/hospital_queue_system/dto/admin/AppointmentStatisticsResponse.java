package com.kushagre.hospital_queue_system.dto.admin;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class AppointmentStatisticsResponse {

    private long totalAppointments;

    private long todayAppointments;

    private long bookedAppointments;

    private long confirmedAppointments;

    private long checkedInAppointments;

    private long inQueueAppointments;

    private long inConsultationAppointments;

    private long completedAppointments;

    private long cancelledAppointments;

    private long noShowAppointments;

    private long activeDoctors;

    private long activePatients;

}