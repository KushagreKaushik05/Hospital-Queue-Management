package com.kushagre.hospital_queue_system.exception;

public class ScheduleAlreadyExistsException extends RuntimeException {

    public ScheduleAlreadyExistsException(String message) {
        super(message);
    }
}