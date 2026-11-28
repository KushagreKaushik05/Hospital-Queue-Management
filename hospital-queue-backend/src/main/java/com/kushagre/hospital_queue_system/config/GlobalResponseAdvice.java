package com.kushagre.hospital_queue_system.config;

import com.kushagre.hospital_queue_system.dto.common.ApiResponse;
import com.kushagre.hospital_queue_system.exception.ErrorResponse;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.core.MethodParameter;
import org.springframework.http.MediaType;
import org.springframework.http.converter.HttpMessageConverter;
import org.springframework.http.server.ServerHttpRequest;
import org.springframework.http.server.ServerHttpResponse;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.servlet.mvc.method.annotation.ResponseBodyAdvice;

import java.time.LocalDateTime;

@RestControllerAdvice
public class GlobalResponseAdvice
        implements ResponseBodyAdvice<Object> {


    // ============================================================
    // SHOULD WRAP RESPONSE?
    // ============================================================

    @Override
    public boolean supports(
            MethodParameter returnType,
            Class<? extends HttpMessageConverter<?>> converterType
    ) {

        return true;
    }


    // ============================================================
    // WRAP RESPONSE
    // ============================================================

    @Override
    public Object beforeBodyWrite(

            Object body,

            MethodParameter returnType,

            MediaType selectedContentType,

            Class<? extends HttpMessageConverter<?>> selectedConverterType,

            ServerHttpRequest request,

            ServerHttpResponse response
    ) {

        // --------------------------------------------------------
        // Do not wrap an already wrapped response
        // --------------------------------------------------------

        if (body instanceof ApiResponse<?>) {
            return body;
        }


        // --------------------------------------------------------
        // ErrorResponse is handled separately by
        // GlobalExceptionHandler
        // --------------------------------------------------------

        if (body instanceof ErrorResponse) {
            return body;
        }


        // --------------------------------------------------------
        // String responses need special handling because
        // StringHttpMessageConverter expects String
        // --------------------------------------------------------

        if (body instanceof String) {

            return body;
        }


        // --------------------------------------------------------
        // HTTP 204 - No Content
        // --------------------------------------------------------

        if (response.getHeaders().getContentLength() == 0) {

            return body;
        }


        // --------------------------------------------------------
        // Create global API response
        // --------------------------------------------------------

        return ApiResponse.builder()
                .success(true)
                .message("Request successful.")
                .data(body)
                .timestamp(LocalDateTime.now())
                .path(
                        request
                                .getURI()
                                .getPath()
                )
                .build();
    }
}