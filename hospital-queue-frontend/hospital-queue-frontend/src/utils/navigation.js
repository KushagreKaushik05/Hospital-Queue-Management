import ROUTES from "@/constants/routes";
import ROLES from "@/constants/roles";

export const getDashboardRoute = (role) => {
    switch (role) {
        case ROLES.ADMIN:
            return ROUTES.ADMIN;

        case ROLES.DOCTOR:
            return ROUTES.DOCTOR;

        case ROLES.PATIENT:
            return ROUTES.PATIENT;

        case ROLES.RECEPTIONIST:
            return ROUTES.RECEPTIONIST;

        default:
            return ROUTES.LOGIN;
    }
};