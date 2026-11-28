package com.kushagre.hospital_queue_system.dto.doctor;


import com.kushagre.hospital_queue_system.entity.enums.Department;
import com.kushagre.hospital_queue_system.entity.enums.Role;
import com.kushagre.hospital_queue_system.entity.enums.Specialization;
import lombok.Builder;
import lombok.Data;

import java.math.BigDecimal;

@Data
@Builder
public class DoctorResponse {

    private Long doctorId;
    private Long userId;
    private String employeeId;
    private String fullName;
    private String email;
    private Role role;
    private Specialization specialization;
    private Department department;
    private String qualification;
    private Integer experienceYears;
    private BigDecimal consultationFee;


}
