package com.kushagre.hospital_queue_system.dto.doctor;

import com.kushagre.hospital_queue_system.entity.enums.Department;
import com.kushagre.hospital_queue_system.entity.enums.Specialization;
import jakarta.validation.constraints.*;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class CreateDoctorAccountRequest {

    @NotBlank
    private String fullName;

    @Email
    private String email;

    @NotBlank
    private String password;

    @Pattern(regexp = "^[6-9][0-9]{9}$")
    private String phone;

    @NotNull
    private Department department;

    @NotNull
    private Specialization specialization;

    @NotBlank
    private String qualification;

    @NotNull
    private Integer experienceYears;

    @NotNull
    private BigDecimal consultationFee;
}