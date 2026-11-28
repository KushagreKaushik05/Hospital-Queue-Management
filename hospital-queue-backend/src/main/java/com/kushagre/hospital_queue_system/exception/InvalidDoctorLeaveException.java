package com.kushagre.hospital_queue_system.exception;

public class InvalidDoctorLeaveException extends RuntimeException {

    public InvalidDoctorLeaveException(String message) {
        super(message);
    }
}