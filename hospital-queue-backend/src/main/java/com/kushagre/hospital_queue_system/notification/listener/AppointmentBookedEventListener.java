package com.kushagre.hospital_queue_system.notification.listener;

import com.kushagre.hospital_queue_system.notification.event.AppointmentBookedEvent;
import com.kushagre.hospital_queue_system.notification.service.EmailTemplateService;
import com.kushagre.hospital_queue_system.notification.service.NotificationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Slf4j
@Component
@RequiredArgsConstructor
public class AppointmentBookedEventListener {

    private final NotificationService notificationService;

    private final EmailTemplateService emailTemplateService;

    @Async("notificationExecutor")
    @TransactionalEventListener(
            phase = TransactionPhase.AFTER_COMMIT
    )
    public void handleAppointmentBooked(
            AppointmentBookedEvent event
    ) {

        notificationService.sendEmail(
                emailTemplateService.buildAppointmentBookedEmail(
                        event.getAppointment()
                )
        );

        log.info(
                "Appointment booked notification processed for {}",
                event.getAppointment().getAppointmentNumber()
        );
    }
}