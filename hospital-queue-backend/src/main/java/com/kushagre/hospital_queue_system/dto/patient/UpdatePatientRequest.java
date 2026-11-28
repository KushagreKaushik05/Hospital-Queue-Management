package com.kushagre.hospital_queue_system.dto.patient;

import com.kushagre.hospital_queue_system.entity.enums.BloodGroup;
import com.kushagre.hospital_queue_system.entity.enums.Gender;
import jakarta.validation.constraints.Past;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.Data;

import java.time.LocalDate;

@Data
public class UpdatePatientRequest {

    @Past(message = "Date of birth must be in the past")
    private LocalDate dateOfBirth;

    private Gender gender;

    private BloodGroup bloodGroup;

    @Size(max = 500, message = "Address cannot exceed 500 characters")
    private String address;

    @Pattern(
            regexp = "^[6-9][0-9]{9}$",
            message = "Invalid emergency contact number"
    )
    private String emergencyContact;
}