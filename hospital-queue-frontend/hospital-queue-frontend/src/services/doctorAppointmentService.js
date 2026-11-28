import axiosClient from "@/api/axiosClient";


// ============================================================
// GET DOCTOR APPOINTMENTS BY DATE
// ============================================================

export const getDoctorAppointments = async (
    date
) => {

    const response =
        await axiosClient.get(
            "/doctors/appointments",
            {
                params: {
                    date,
                },
            }
        );

    return response.data;
};


// ============================================================
// GET DOCTOR APPOINTMENTS BY STATUS
// ============================================================

export const getDoctorAppointmentsByStatus =
    async (
        status
    ) => {

        const response =
            await axiosClient.get(
                "/doctors/appointments/status",
                {
                    params: {
                        status,
                    },
                }
            );

        return response.data;
    };


// ============================================================
// START CONSULTATION
// ============================================================

export const startConsultation = async (
    appointmentNumber
) => {

    const response =
        await axiosClient.put(
            `/doctors/appointments/${appointmentNumber}/start`
        );

    return response.data;
};


// ============================================================
// COMPLETE APPOINTMENT
// ============================================================

export const completeAppointment = async ({
                                              appointmentNumber,
                                              data,
                                          }) => {

    const response =
        await axiosClient.put(
            `/doctors/appointments/${appointmentNumber}/complete`,
            data
        );

    return response.data;
};