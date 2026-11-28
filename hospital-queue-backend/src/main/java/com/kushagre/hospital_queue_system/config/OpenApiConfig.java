package com.kushagre.hospital_queue_system.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    public static final String SECURITY_SCHEME_NAME = "Bearer Authentication";

    @Bean
    public OpenAPI hospitalQueueOpenAPI() {

        return new OpenAPI()

                .info(
                        new Info()
                                .title("Hospital Queue Management System API")
                                .version("1.0.0")
                                .description("""
                                        Enterprise Hospital Queue Management System

                                        Features
                                        • JWT Authentication
                                        • Role Based Authorization
                                        • Appointment Management
                                        • Queue Management
                                        • Doctor Scheduling
                                        • Leave Management
                                        • Reception Management
                                        """)
                                .contact(
                                        new Contact()
                                                .name("Kushagre Kaushik")
                                )
                                .license(
                                        new License()
                                                .name("MIT License")
                                )
                )

                .addSecurityItem(
                        new SecurityRequirement()
                                .addList(SECURITY_SCHEME_NAME)
                )

                .components(
                        new Components()
                                .addSecuritySchemes(
                                        SECURITY_SCHEME_NAME,
                                        new SecurityScheme()
                                                .name("Authorization")
                                                .type(SecurityScheme.Type.HTTP)
                                                .scheme("bearer")
                                                .bearerFormat("JWT")
                                                .in(SecurityScheme.In.HEADER)
                                )
                );
    }
}