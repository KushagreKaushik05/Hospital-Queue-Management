import axiosClient from "@/api/axiosClient";

export const getMyReceptionistProfile = async () => {
    const response = await axiosClient.get(
        "/receptionists/me"
    );

    return response.data;
};