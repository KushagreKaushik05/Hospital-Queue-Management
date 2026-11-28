package com.kushagre.hospital_queue_system.notification.service;

import java.util.Map;

public interface TemplateService {

    String processTemplate(
            String templateName,
            Map<String, Object> variables
    );
}