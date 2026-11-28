package com.kushagre.hospital_queue_system.exception;

public class DoctorUnavailableException extends RuntimeException {

    public DoctorUnavailableException() {
        super("Doctor is unavailable.");
    }

    public DoctorUnavailableException(String message) {
        super(message);
    }
}