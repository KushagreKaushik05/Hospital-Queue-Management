package com.kushagre.hospital_queue_system.exception;

public class DoctorProfileAlreadyExistsException extends RuntimeException {
    public DoctorProfileAlreadyExistsException(String message) {
        super(message);
    }
}
