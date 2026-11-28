package com.kushagre.hospital_queue_system.mapper;

import com.kushagre.hospital_queue_system.dto.appointments.AppointmentResponse;
import com.kushagre.hospital_queue_system.dto.appointments.BookAppointmentRequest;
import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.Doctor;
import com.kushagre.hospital_queue_system.entity.Patient;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import org.springframework.stereotype.Component;

@Component
public class AppointmentMapper {

    // ============================================================
    // APPOINTMENT REQUEST -> ENTITY
    // ============================================================

    public Appointment toEntity(
            BookAppointmentRequest request,
            Doctor doctor,
            Patient patient,
            String appointmentNumber
    ) {

        return Appointment.builder()
                .appointmentNumber(appointmentNumber)
                .doctor(doctor)
                .patient(patient)
                .appointmentDate(
                        request.getAppointmentDate()
                )
                .appointmentTime(
                        request.getAppointmentTime()
                )
                .reasonForVisit(
                        request.getReasonForVisit()
                )

                /*
                 * BOOKED is the initial appointment state.
                 *
                 * This system does NOT have a separate
                 * CONFIRMED state.
                 */
                .status(
                        AppointmentStatus.BOOKED
                )
                .build();
    }


    // ============================================================
    // ENTITY -> RESPONSE
    // ============================================================

    public AppointmentResponse toResponse(
            Appointment appointment
    ) {

        return AppointmentResponse.builder()

                .appointmentNumber(
                        appointment.getAppointmentNumber()
                )

                .doctorId(
                        appointment.getDoctor().getId()
                )

                .doctorName(
                        appointment.getDoctor()
                                .getUser()
                                .getFullName()
                )

                .doctorEmployeeId(
                        appointment.getDoctor()
                                .getEmployeeId()
                )

                .specialization(
                        appointment.getDoctor()
                                .getSpecialization()
                                .name()
                )

                .patientId(
                        appointment.getPatient().getId()
                )

                .patientName(
                        appointment.getPatient()
                                .getUser()
                                .getFullName()
                )

                .appointmentDate(
                        appointment.getAppointmentDate()
                )

                .appointmentTime(
                        appointment.getAppointmentTime()
                )

                .reasonForVisit(
                        appointment.getReasonForVisit()
                )

                .doctorNotes(
                        appointment.getDoctorNotes()
                )

                .cancellationReason(
                        appointment.getCancellationReason()
                )

                .status(
                        appointment.getStatus()
                )

                .build();
    }
}