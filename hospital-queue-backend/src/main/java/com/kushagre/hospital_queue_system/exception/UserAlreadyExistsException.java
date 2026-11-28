package com.kushagre.hospital_queue_system.exception;

public class UserAlreadyExistsException extends RuntimeException {

    public UserAlreadyExistsException() {
        super("Email is already registered");
    }

}