const ROUTES = {
    ROOT: "/",

    // Authentication
    LOGIN: "/login",
    REGISTER: "/register",

    // Dashboards
    ADMIN: "/admin",
    DOCTOR: "/doctor",
    PATIENT: "/patient",
    RECEPTIONIST: "/receptionist",

    // ============================================================
    // ADMIN
    // ============================================================

    ADMIN_USERS: "/admin/users",
    ADMIN_DOCTORS: "/admin/doctors",
    ADMIN_RECEPTIONISTS: "/admin/receptionists",

    // ============================================================
    // PATIENT
    // ============================================================

    PATIENT_PROFILE: "/patient/profile",
    PATIENT_BOOK_APPOINTMENT: "/patient/book",
    PATIENT_HISTORY: "/patient/history",
    PATIENT_UPCOMING: "/patient/upcoming",

    // ============================================================
    // DOCTOR
    // ============================================================

    DOCTOR_APPOINTMENTS: "/doctor/appointments",
    DOCTOR_PROFILE: "/doctor/profile",
    DOCTOR_SCHEDULE: "/doctor/schedule",
    DOCTOR_LEAVES: "/doctor/leaves",

    // ============================================================
    // RECEPTIONIST
    // ============================================================

    RECEPTIONIST_APPOINTMENTS: "/receptionist/appointments",

    RECEPTIONIST_QUEUE: "/receptionist/queue",
};

export default ROUTES;