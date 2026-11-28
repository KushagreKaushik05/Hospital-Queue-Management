import ROUTES from "./routes";

const NAVIGATION = {
    ADMIN: {
        dashboard: ROUTES.ADMIN,
        users: ROUTES.ADMIN_USERS,
        doctors: ROUTES.ADMIN_DOCTORS,
        receptionists: ROUTES.ADMIN_RECEPTIONISTS,
    },

    DOCTOR: {
        dashboard: ROUTES.DOCTOR,
        appointments: ROUTES.DOCTOR_APPOINTMENTS,
        profile: ROUTES.DOCTOR_PROFILE,
        schedule: ROUTES.DOCTOR_SCHEDULE,
        leaves: ROUTES.DOCTOR_LEAVES,
    },

    PATIENT: {
        dashboard: ROUTES.PATIENT,
        profile: ROUTES.PATIENT_PROFILE,
        bookAppointment: ROUTES.PATIENT_BOOK_APPOINTMENT,
        appointmentHistory: ROUTES.PATIENT_HISTORY,
        upcomingAppointments: ROUTES.PATIENT_UPCOMING,
    },

    RECEPTIONIST: {
        dashboard: ROUTES.RECEPTIONIST,
        appointments: ROUTES.RECEPTIONIST_APPOINTMENTS,
        queue: ROUTES.RECEPTIONIST_QUEUE,
    },
};

export default NAVIGATION;