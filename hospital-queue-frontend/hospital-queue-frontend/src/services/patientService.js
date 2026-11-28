import axiosClient from "@/api/axiosClient";


export const getPatientProfile = async () => {

    const response = await axiosClient.get(
        "/patients/me"
    );

    return response.data;

};


export const updatePatientProfile = async (data) => {

    const response = await axiosClient.patch(
        "/patients/me",
        data
    );

    return response.data;

};