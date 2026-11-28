package com.kushagre.hospital_queue_system.notification.service.impl;

import com.kushagre.hospital_queue_system.notification.service.TemplateService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class TemplateServiceImpl
        implements TemplateService {

    private final TemplateEngine templateEngine;

    @Override
    public String processTemplate(
            String templateName,
            Map<String, Object> variables
    ) {

        Context context = new Context();

        context.setVariables(variables);

        return templateEngine.process(
                templateName,
                context
        );
    }
}