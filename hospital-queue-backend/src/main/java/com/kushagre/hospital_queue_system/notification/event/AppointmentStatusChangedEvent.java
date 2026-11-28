package com.kushagre.hospital_queue_system.notification.event;

import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import lombok.Getter;
import org.springframework.context.ApplicationEvent;

@Getter
public class AppointmentStatusChangedEvent
        extends ApplicationEvent {

    private final String appointmentNumber;

    private final AppointmentStatus previousStatus;

    private final AppointmentStatus newStatus;

    public AppointmentStatusChangedEvent(
            Object source,
            String appointmentNumber,
            AppointmentStatus previousStatus,
            AppointmentStatus newStatus
    ) {

        super(source);

        this.appointmentNumber = appointmentNumber;
        this.previousStatus = previousStatus;
        this.newStatus = newStatus;
    }
}