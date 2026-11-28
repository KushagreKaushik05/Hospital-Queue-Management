package com.kushagre.hospital_queue_system.dto.admin;

import com.kushagre.hospital_queue_system.dto.appointments.QueueResponse;
import lombok.Builder;
import lombok.Data;

import java.util.List;

@Data
@Builder
public class DoctorQueueResponse {

    private Long doctorId;

    private String doctorName;

    private String specialization;

    private List<QueueResponse> queue;

}