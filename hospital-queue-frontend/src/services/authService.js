import axiosClient from "@/api/axiosClient";


export const loginUser = async (
    data
) => {

    const response =
        await axiosClient.post(
            "/auth/login",
            data
        );

    return response.data;
};


export const registerPatient =
    async (data) => {

        const response =
            await axiosClient.post(
                "/auth/register",
                data
            );

        return response.data;
    };