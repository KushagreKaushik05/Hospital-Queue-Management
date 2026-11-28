package com.kushagre.hospital_queue_system.exception;

public class PhoneAlreadyExistsException extends RuntimeException{

    public PhoneAlreadyExistsException(){
        super("Phone number already exists");
    }

}
