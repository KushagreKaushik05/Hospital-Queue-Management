package com.kushagre.hospital_queue_system.exception;

public class EmployeeIdAlreadyExistsException extends RuntimeException {
    public EmployeeIdAlreadyExistsException(String message) {
        super(message);
    }
}
