package com.kushagre.hospital_queue_system.notification.event;

import com.kushagre.hospital_queue_system.entity.Appointment;
import lombok.Getter;
import org.springframework.context.ApplicationEvent;

@Getter
public class AppointmentBookedEvent extends ApplicationEvent {

    private final Appointment appointment;

    private final String performedBy;

    private final String performedByRole;

    public AppointmentBookedEvent(
            Object source,
            Appointment appointment,
            String performedBy,
            String performedByRole
    ) {

        super(source);

        this.appointment = appointment;
        this.performedBy = performedBy;
        this.performedByRole = performedByRole;
    }
}