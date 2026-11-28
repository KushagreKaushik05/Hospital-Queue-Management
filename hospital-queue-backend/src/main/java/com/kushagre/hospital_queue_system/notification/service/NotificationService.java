package com.kushagre.hospital_queue_system.notification.service;

import com.kushagre.hospital_queue_system.dto.notification.EmailRequest;

public interface NotificationService {
    void sendEmail(EmailRequest request);
}
