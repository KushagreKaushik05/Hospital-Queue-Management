package com.kushagre.hospital_queue_system.notification.listener;

import com.kushagre.hospital_queue_system.notification.event.AppointmentCancelledEvent;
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
public class AppointmentCancelledEventListener {

    private final NotificationService notificationService;

    private final EmailTemplateService emailTemplateService;


    @Async("notificationExecutor")
    @TransactionalEventListener(
            phase = TransactionPhase.AFTER_COMMIT
    )
    public void handle(
            AppointmentCancelledEvent event
    ) {

        notificationService.sendEmail(
                emailTemplateService.buildAppointmentCancelledEmail(
                        event.getAppointment()
                )
        );

        log.info(
                "Cancellation notification sent for {}",
                event.getAppointment()
                        .getAppointmentNumber()
        );
    }
}