package com.kushagre.hospital_queue_system.dto.doctor;


import com.kushagre.hospital_queue_system.entity.enums.Department;
import com.kushagre.hospital_queue_system.entity.enums.Specialization;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Min;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class UpdateDoctorRequest {

//    private String employeeId;
    private Specialization specialization;
    private Department department;
    private String qualification;

    @Min(value = 0 , message = "Experience Cannot be negative")
    private Integer experienceYears;

    @DecimalMin(value = "0.0" , inclusive = true , message = "Consulation fee cannot be negative")
    private BigDecimal consultationFee;



}
