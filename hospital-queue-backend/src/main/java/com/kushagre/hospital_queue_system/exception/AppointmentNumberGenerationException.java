package com.kushagre.hospital_queue_system.exception;

public class AppointmentNumberGenerationException extends RuntimeException {
    public AppointmentNumberGenerationException() {
      super("Unable to generate a unique appointment number.");
    }
}
