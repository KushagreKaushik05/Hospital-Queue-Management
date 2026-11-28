import axiosClient from "@/api/axiosClient";


export const getAvailableSlots = async (
    doctorId,
    date
) => {

    const response = await axiosClient.get(
        `/doctors/${doctorId}/available-slots`,
        {
            params: {
                appointmentDate: date
            }
        }
    );


    return response.data;
};