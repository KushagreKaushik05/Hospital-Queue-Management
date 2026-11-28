package com.kushagre.hospital_queue_system.notification.service.impl;

import com.kushagre.hospital_queue_system.dto.notification.EmailRequest;
import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.notification.service.EmailTemplateService;
import com.kushagre.hospital_queue_system.notification.service.TemplateService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class EmailTemplateServiceImpl
        implements EmailTemplateService {

    private final TemplateService templateService;


    // ============================================================
    // APPOINTMENT BOOKED
    // ============================================================

    @Override
    public EmailRequest buildAppointmentBookedEmail(
            Appointment appointment
    ) {

        Map<String, Object> variables =
                createCommonVariables(appointment);

        String htmlBody =
                templateService.processTemplate(
                        "email/appointment-booked",
                        variables
                );

        return EmailRequest.builder()
                .recipient(
                        appointment.getPatient()
                                .getUser()
                                .getEmail()
                )
                .subject(
                        "Appointment Booked Successfully"
                )
                .body(htmlBody)
                .build();
    }


    // ============================================================
    // APPOINTMENT CANCELLED
    // ============================================================

    @Override
    public EmailRequest buildAppointmentCancelledEmail(
            Appointment appointment
    ) {

        Map<String, Object> variables =
                createCommonVariables(appointment);

        variables.put(
                "reason",
                appointment.getCancellationReason()
        );

        String html =
                templateService.processTemplate(
                        "email/appointment-cancelled",
                        variables
                );

        return EmailRequest.builder()
                .recipient(
                        appointment.getPatient()
                                .getUser()
                                .getEmail()
                )
                .subject(
                        "Appointment Cancelled"
                )
                .body(html)
                .build();
    }


    // ============================================================
    // APPOINTMENT STATUS CHANGED
    // ============================================================

    @Override
    public EmailRequest buildAppointmentStatusChangedEmail(
            Appointment appointment,
            AppointmentStatus previousStatus,
            AppointmentStatus newStatus
    ) {

        Map<String, Object> variables =
                createCommonVariables(appointment);

        variables.put(
                "previousStatus",
                formatStatus(previousStatus)
        );

        variables.put(
                "newStatus",
                formatStatus(newStatus)
        );

        variables.put(
                "statusMessage",
                buildStatusMessage(newStatus)
        );

        String html =
                templateService.processTemplate(
                        "email/appointment-status-updated",
                        variables
                );

        return EmailRequest.builder()
                .recipient(
                        appointment.getPatient()
                                .getUser()
                                .getEmail()
                )
                .subject(
                        buildSubject(newStatus)
                )
                .body(html)
                .build();
    }


    // ============================================================
    // COMMON VARIABLES
    // ============================================================

    private Map<String, Object> createCommonVariables(
            Appointment appointment
    ) {

        Map<String, Object> variables =
                new HashMap<>();

        variables.put(
                "patientName",
                appointment.getPatient()
                        .getUser()
                        .getFullName()
        );

        variables.put(
                "doctorName",
                appointment.getDoctor()
                        .getUser()
                        .getFullName()
        );

        variables.put(
                "appointmentNumber",
                appointment.getAppointmentNumber()
        );

        variables.put(
                "appointmentDate",
                appointment.getAppointmentDate()
        );

        variables.put(
                "appointmentTime",
                appointment.getAppointmentTime()
        );

        return variables;
    }


    // ============================================================
    // SUBJECT
    // ============================================================

    private String buildSubject(
            AppointmentStatus status
    ) {

        return switch (status) {

            case CHECKED_IN ->
                    "Appointment Check-In Confirmed";

            case WAITING ->
                    "You Are Now in the Waiting Queue";

            case IN_CONSULTATION ->
                    "Your Consultation Has Started";

            case COMPLETED ->
                    "Appointment Completed";

            case NO_SHOW ->
                    "Appointment Marked as No-Show";

            default ->
                    "Appointment Status Updated";
        };
    }


    // ============================================================
    // STATUS MESSAGE
    // ============================================================

    private String buildStatusMessage(
            AppointmentStatus status
    ) {

        return switch (status) {

            case CHECKED_IN ->
                    "You have successfully checked in for your appointment.";

            case WAITING ->
                    "You are now in the waiting queue. "
                            + "Please remain available until the doctor is ready.";

            case IN_CONSULTATION ->
                    "Your consultation with the doctor has started.";

            case COMPLETED ->
                    "Your appointment has been completed successfully.";

            case NO_SHOW ->
                    "This appointment has been marked as a no-show "
                            + "because you did not attend the scheduled appointment.";

            default ->
                    "Your appointment status has been updated.";
        };
    }


    // ============================================================
    // FORMAT STATUS
    // ============================================================

    private String formatStatus(
            AppointmentStatus status
    ) {

        if (status == null) {
            return "Unknown";
        }

        return status.name()
                .replace("_", " ");
    }
}