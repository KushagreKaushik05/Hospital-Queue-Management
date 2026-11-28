package com.kushagre.hospital_queue_system.dto.common;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ApiResponse<T> {

    private boolean success;

    private String message;

    private T data;

    private ErrorData error;

    private LocalDateTime timestamp;

    private String path;


    @Getter
    @Builder
    @NoArgsConstructor
    @AllArgsConstructor
    public static class ErrorData {

        private int status;

        private String error;

        private String message;
    }
}