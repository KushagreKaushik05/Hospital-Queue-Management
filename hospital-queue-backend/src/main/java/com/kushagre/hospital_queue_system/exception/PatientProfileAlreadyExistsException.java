package com.kushagre.hospital_queue_system.exception;

public class PatientProfileAlreadyExistsException extends RuntimeException {
    public PatientProfileAlreadyExistsException(String message) {
        super(message);
    }
}
