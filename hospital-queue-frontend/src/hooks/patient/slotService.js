import axiosClient from "@/api/axios";


export const getAvailableSlots = async (
    doctorId,
    date
) => {

    const response = await axiosClient.get(
        `/doctors/${doctorId}/slots`,
        {
            params:{
                date
            }
        }
    );


    return response.data;
};