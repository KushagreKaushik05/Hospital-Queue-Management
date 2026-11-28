import axiosClient from "@/api/axiosClient";

export const getMySchedules = async () => {
    const response = await axiosClient.get(
        "/doctors/me/schedules"
    );

    return response.data;
};

export const getDoctorSchedule = async (
    dayOfWeek,
    date
) => {
    const response = await axiosClient.get(
        `/doctors/me/schedules/${dayOfWeek}`,
        {
            params: date ? { date } : {},
        }
    );

    return response.data;
};

export const createDoctorSchedule = async (data) => {
    const response = await axiosClient.post(
        "/doctors/me/schedules",
        data
    );

    return response.data;
};

export const updateDoctorSchedule = async ({
                                               dayOfWeek,
                                               effectiveFrom,
                                               data,
                                           }) => {
    const response = await axiosClient.put(
        `/doctors/me/schedules/${dayOfWeek}`,
        data,
        {
            params: {
                effectiveFrom,
            },
        }
    );

    return response.data;
};

export const deleteDoctorSchedule = async ({
                                               dayOfWeek,
                                               effectiveFrom,
                                           }) => {
    await axiosClient.delete(
        `/doctors/me/schedules/${dayOfWeek}`,
        {
            params: {
                effectiveFrom,
            },
        }
    );
};