import axiosClient from "@/api/axiosClient";


/* =========================================================
   GET TODAY'S APPOINTMENTS
========================================================= */

export const getTodayReceptionAppointments = async () => {
    const response = await axiosClient.get(
        "/reception/appointments/today"
    );

    return response.data;
};


/* =========================================================
   GET WAITING APPOINTMENTS
========================================================= */

export const getWaitingReceptionAppointments = async () => {
    const response = await axiosClient.get(
        "/reception/appointments/waiting"
    );

    return response.data;
};


/* =========================================================
   GET APPOINTMENTS BY STATUS
========================================================= */

export const getReceptionAppointmentsByStatus = async (
    status
) => {
    const response = await axiosClient.get(
        `/reception/appointments/status/${status}`
    );

    return response.data;
};


/* =========================================================
   CHECK IN
   BOOKED -> CHECKED_IN
========================================================= */

export const checkInAppointment = async (
    appointmentNumber
) => {
    const response = await axiosClient.put(
        `/reception/appointments/${appointmentNumber}/check-in`
    );

    return response.data;
};


/* =========================================================
   MOVE TO WAITING
   CHECKED_IN -> WAITING
========================================================= */

export const moveAppointmentToWaiting = async (
    appointmentNumber
) => {
    const response = await axiosClient.put(
        `/reception/appointments/${appointmentNumber}/waiting`
    );

    return response.data;
};


/* =========================================================
   MARK NO SHOW
========================================================= */

export const markAppointmentNoShow = async (
    appointmentNumber
) => {
    const response = await axiosClient.put(
        `/reception/appointments/${appointmentNumber}/no-show`
    );

    return response.data;
};


/* =========================================================
   CANCEL APPOINTMENT
========================================================= */

export const cancelReceptionAppointment = async (
    appointmentNumber,
    data
) => {
    const response = await axiosClient.put(
        `/reception/appointments/${appointmentNumber}/cancel`,
        data
    );

    return response.data;
};