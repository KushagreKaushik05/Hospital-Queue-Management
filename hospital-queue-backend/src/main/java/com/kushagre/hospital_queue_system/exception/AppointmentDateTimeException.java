package com.kushagre.hospital_queue_system.exception;

public class AppointmentDateTimeException extends RuntimeException {

    public AppointmentDateTimeException() {
        super("Appointment date and time must be in the future.");
    }

}