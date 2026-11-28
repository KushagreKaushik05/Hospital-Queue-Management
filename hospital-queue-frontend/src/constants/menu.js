import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/Person";
import EventIcon from "@mui/icons-material/Event";
import HistoryIcon from "@mui/icons-material/History";
import PeopleIcon from "@mui/icons-material/People";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import AssignmentIcon from "@mui/icons-material/Assignment";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import PersonAddIcon from "@mui/icons-material/PersonAdd";

import NAVIGATION from "./navigation";


const MENU = {

    // =========================================================
    // PATIENT
    // =========================================================

    PATIENT: [

        {
            title: "Dashboard",
            icon: DashboardIcon,
            path:
            NAVIGATION.PATIENT.dashboard,
        },

        {
            title: "Profile",
            icon: PersonIcon,
            path:
            NAVIGATION.PATIENT.profile,
        },

        {
            title: "Book Appointment",
            icon: EventIcon,
            path:
            NAVIGATION.PATIENT.bookAppointment,
        },

        {
            title: "Upcoming Appointments",
            icon: EventIcon,
            path:
            NAVIGATION.PATIENT.upcomingAppointments,
        },

        {
            title: "Appointment History",
            icon: HistoryIcon,
            path:
            NAVIGATION.PATIENT.appointmentHistory,
        },

    ],


    // =========================================================
    // DOCTOR
    // =========================================================

    DOCTOR: [

        {
            title: "Dashboard",
            icon: DashboardIcon,
            path:
            NAVIGATION.DOCTOR.dashboard,
        },

        {
            title: "Appointments",
            icon: AssignmentIcon,
            path:
            NAVIGATION.DOCTOR.appointments,
        },

        {
            title: "Schedule",
            icon: EventIcon,
            path:
            NAVIGATION.DOCTOR.schedule,
        },

        {
            title: "Leaves",
            icon: EventAvailableIcon,
            path:
            NAVIGATION.DOCTOR.leaves,
        },

    ],


    // =========================================================
    // RECEPTIONIST
    // =========================================================

    RECEPTIONIST: [

        {
            title: "Dashboard",
            icon: DashboardIcon,
            path:
            NAVIGATION.RECEPTIONIST.dashboard,
        },

        {
            title: "Appointments",
            icon: EventIcon,
            path:
            NAVIGATION.RECEPTIONIST.appointments,
        },

        {
            title: "Queue",
            icon: AssignmentIcon,
            path:
            NAVIGATION.RECEPTIONIST.queue,
        },

    ],


    // =========================================================
    // ADMIN
    // =========================================================

    ADMIN: [

        {
            title: "Dashboard",
            icon: DashboardIcon,
            path:
            NAVIGATION.ADMIN.dashboard,
        },

        {
            title: "Users",
            icon: PeopleIcon,
            path:
            NAVIGATION.ADMIN.users,
        },

        {
            title: "Doctors",
            icon: MedicalServicesIcon,
            path:
            NAVIGATION.ADMIN.doctors,
        },

        {
            title: "Receptionists",
            icon: PersonAddIcon,
            path:
            NAVIGATION.ADMIN.receptionists,
        },

    ],

};


export default MENU;