package com.kushagre.hospital_queue_system.exception;

public class InvalidAppointmentTransitionException
        extends RuntimeException {

    public InvalidAppointmentTransitionException(
            String message
    ) {
        super(message);
    }

}