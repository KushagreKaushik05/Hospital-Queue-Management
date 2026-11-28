package com.kushagre.hospital_queue_system.notification.listener;

import com.kushagre.hospital_queue_system.entity.Appointment;
import com.kushagre.hospital_queue_system.entity.enums.AppointmentStatus;
import com.kushagre.hospital_queue_system.notification.event.AppointmentStatusChangedEvent;
import com.kushagre.hospital_queue_system.notification.service.EmailTemplateService;
import com.kushagre.hospital_queue_system.notification.service.NotificationService;
import com.kushagre.hospital_queue_system.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Slf4j
@Component
@RequiredArgsConstructor
public class AppointmentStatusChangedEventListener {

    private final AppointmentRepository appointmentRepository;

    private final NotificationService notificationService;

    private final EmailTemplateService emailTemplateService;


    @Async("notificationExecutor")
    @TransactionalEventListener(
            phase = TransactionPhase.AFTER_COMMIT
    )
    public void handle(
            AppointmentStatusChangedEvent event
    ) {

        if (!shouldNotify(event.getNewStatus())) {

            log.debug(
                    "No status notification required. appointment={}, status={}",
                    event.getAppointmentNumber(),
                    event.getNewStatus()
            );

            return;
        }

        Appointment appointment =
                appointmentRepository
                        .findByAppointmentNumberForNotification(
                                event.getAppointmentNumber()
                        )
                        .orElse(null);

        if (appointment == null) {

            log.warn(
                    "Unable to send status notification. " +
                            "Appointment {} no longer exists.",
                    event.getAppointmentNumber()
            );

            return;
        }

        notificationService.sendEmail(
                emailTemplateService.buildAppointmentStatusChangedEmail(
                        appointment,
                        event.getPreviousStatus(),
                        event.getNewStatus()
                )
        );

        log.info(
                "Appointment status notification processed. " +
                        "appointment={}, previousStatus={}, newStatus={}",
                event.getAppointmentNumber(),
                event.getPreviousStatus(),
                event.getNewStatus()
        );
    }


    private boolean shouldNotify(
            AppointmentStatus status
    ) {

        return status == AppointmentStatus.CHECKED_IN
                || status == AppointmentStatus.WAITING
                || status == AppointmentStatus.IN_CONSULTATION
                || status == AppointmentStatus.COMPLETED
                || status == AppointmentStatus.NO_SHOW;
    }
}