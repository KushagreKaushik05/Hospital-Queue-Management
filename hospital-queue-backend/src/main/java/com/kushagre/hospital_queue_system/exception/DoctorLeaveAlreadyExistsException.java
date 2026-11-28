package com.kushagre.hospital_queue_system.exception;

public class DoctorLeaveAlreadyExistsException extends RuntimeException {

  public DoctorLeaveAlreadyExistsException(String message) {
    super(message);
  }
}