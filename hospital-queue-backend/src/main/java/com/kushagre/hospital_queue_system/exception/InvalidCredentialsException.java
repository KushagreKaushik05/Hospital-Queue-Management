package com.kushagre.hospital_queue_system.exception;

public class InvalidCredentialsException extends RuntimeException {

    public InvalidCredentialsException(){
        super("Invalid Email or Password");
    }
}
