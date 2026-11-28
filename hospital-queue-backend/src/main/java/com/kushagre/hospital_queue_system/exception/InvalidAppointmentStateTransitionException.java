package com.kushagre.hospital_queue_system.exception;

import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;

public class InvalidAppointmentStateTransitionException extends RuntimeException {
    public InvalidAppointmentStateTransitionException(
            AppointmentStatus current,
            AppointmentStatus target
    ) {

        super(
                "Cannot transition appointment from "
                        + current
                        + " to "
                        + target
        );

    }
    public InvalidAppointmentStateTransitionException(
            String message
    ) {
        super(message);
    }

}
