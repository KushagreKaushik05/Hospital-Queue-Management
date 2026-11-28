package com.kushagre.hospital_queue_system.notification.service.impl;

import com.kushagre.hospital_queue_system.dto.notification.EmailRequest;
import com.kushagre.hospital_queue_system.notification.service.NotificationService;
import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class EmailNotificationService implements NotificationService {

    private final JavaMailSender mailSender;

    @Value("${notification.from}")
    private String fromEmail;

    @Override
    public void sendEmail(EmailRequest request) {

        try {

            MimeMessage message = mailSender.createMimeMessage();

            MimeMessageHelper helper =
                    new MimeMessageHelper(
                            message,
                            true,
                            "UTF-8"
                    );

            helper.setFrom(fromEmail);
            helper.setTo(request.getRecipient());
            helper.setSubject(request.getSubject());

            // HTML Email
            helper.setText(
                    request.getBody(),
                    true
            );

            mailSender.send(message);

            log.info(
                    "Email sent successfully to {}",
                    request.getRecipient()
            );

        } catch (Exception ex) {

            log.error(
                    "Failed to send email to {}",
                    request.getRecipient(),
                    ex
            );
        }
    }
}