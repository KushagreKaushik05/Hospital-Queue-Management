import axiosClient from "@/api/axiosClient";


// ============================================================
// BOOK APPOINTMENT
// ============================================================

export const bookAppointment = async (data) => {

    const response = await axiosClient.post(
        "/patient/appointments",
        data
    );

    return response.data;
};


// ============================================================
// GET MY APPOINTMENTS
// ============================================================

export const getMyAppointments = async () => {

    const response = await axiosClient.get(
        "/patient/appointments"
    );

    return response.data;
};


// ============================================================
// GET APPOINTMENT DETAILS
// ============================================================

export const getAppointmentDetails = async (
    appointmentNumber
) => {

    const response = await axiosClient.get(
        `/patient/appointments/${appointmentNumber}`
    );

    return response.data;
};


// ============================================================
// CANCEL APPOINTMENT
// ============================================================

export const cancelAppointment = async (
    appointmentNumber,
    data
) => {

    const response = await axiosClient.put(
        `/patient/appointments/${appointmentNumber}/cancel`,
        data
    );

    return response.data;
};