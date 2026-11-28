package com.kushagre.hospital_queue_system.entity.enums;

public enum AuditAction {

    // ============================================================
    // APPOINTMENT
    // ============================================================

    APPOINTMENT_BOOKED,
    APPOINTMENT_CANCELLED,
    APPOINTMENT_CHECKED_IN,
    APPOINTMENT_WAITING,
    APPOINTMENT_IN_CONSULTATION,
    APPOINTMENT_COMPLETED,
    APPOINTMENT_NO_SHOW,

    // ============================================================
    // USER
    // ============================================================

    USER_CREATED,
    USER_UPDATED,
    USER_DEACTIVATED,
    USER_REACTIVATED,

    // ============================================================
    // DOCTOR
    // ============================================================

    DOCTOR_CREATED,

    // ============================================================
    // RECEPTIONIST
    // ============================================================

    RECEPTIONIST_CREATED,

    // ============================================================
    // DOCTOR SCHEDULE
    // ============================================================

    DOCTOR_SCHEDULE_CREATED,
    DOCTOR_SCHEDULE_UPDATED,
    DOCTOR_SCHEDULE_DELETED,

    // ============================================================
    // DOCTOR LEAVE
    // ============================================================

    DOCTOR_LEAVE_CREATED,
    DOCTOR_LEAVE_UPDATED,
    DOCTOR_LEAVE_DELETED,

    // ============================================================
    // AUTHENTICATION
    // ============================================================

    LOGIN_SUCCESS,
    LOGIN_FAILED
}