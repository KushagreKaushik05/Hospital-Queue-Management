import axiosClient from "@/api/axiosClient";

export const getMyLeaves = async () => {
    const response = await axiosClient.get(
        "/doctors/leaves"
    );

    return response.data;
};


export const createLeave = async (data) => {
    const response = await axiosClient.post(
        "/doctors/leaves",
        data
    );

    return response.data;
};


export const updateLeave = async ({
                                      leaveDate,
                                      data,
                                  }) => {
    const response = await axiosClient.patch(
        `/doctors/leaves/${leaveDate}`,
        data
    );

    return response.data;
};


export const deleteLeave = async (
    leaveDate
) => {

    await axiosClient.delete(
        `/doctors/leaves/${leaveDate}`
    );
};