import axiosClient from "@/api/axiosClient";


/**
 * ============================================================================
 * DOCTOR PROFILE
 * ============================================================================
 */

export const getMyDoctorProfile = async () => {

    const response =
        await axiosClient.get(
            "/doctors/me"
        );

    return response.data;
};


export const updateMyDoctorProfile = async (
    data
) => {

    const response =
        await axiosClient.put(
            "/doctors/me",
            data
        );

    return response.data;
};


/**
 * ============================================================================
 * DOCTOR DIRECTORY
 * ============================================================================
 *
 * Existing non-paginated endpoint is preserved because other existing
 * functionality may still depend on it.
 */

export const getAllDoctors = async () => {

    const response =
        await axiosClient.get(
            "/doctors"
        );

    return response.data;
};


/**
 * ============================================================================
 * DOCTOR DIRECTORY - PAGINATED + SEARCH + FILTER
 * ============================================================================
 *
 * Backend:
 *
 * GET /api/doctors/search
 *
 * Supported parameters:
 *
 * page
 * size
 * search
 * department
 * specialization
 *
 */

export const searchDoctorsPaged = async ({

                                             page = 0,

                                             size = 10,

                                             search = "",

                                             department,

                                             specialization,

                                         } = {}) => {

    const response =
        await axiosClient.get(
            "/doctors/search",
            {
                params: {

                    search:
                        search || undefined,

                    department:
                        department || undefined,

                    specialization:
                        specialization || undefined,

                    page,

                    size,

                },
            }
        );


    return response.data;
};


/**
 * ============================================================================
 * GET DOCTOR BY ID
 * ============================================================================
 */

export const getDoctorById = async (
    doctorId
) => {

    const response =
        await axiosClient.get(
            `/doctors/${doctorId}`
        );

    return response.data;
};


/**
 * ============================================================================
 * DOCTORS BY DEPARTMENT
 * ============================================================================
 */

export const getDoctorsByDepartment =
    async (
        department
    ) => {

        const response =
            await axiosClient.get(
                "/doctors/department",
                {
                    params: {
                        department,
                    },
                }
            );


        return response.data;
    };


/**
 * ============================================================================
 * DOCTORS BY SPECIALIZATION
 * ============================================================================
 */

export const getDoctorsBySpecialization =
    async (
        specialization
    ) => {

        const response =
            await axiosClient.get(
                "/doctors/specialization",
                {
                    params: {
                        specialization,
                    },
                }
            );


        return response.data;
    };


/**
 * ============================================================================
 * DOCTOR SCHEDULE
 * ============================================================================
 */

export const getMySchedules = async () => {

    const response =
        await axiosClient.get(
            "/doctors/me/schedules"
        );

    return response.data;
};


export const getMySchedule = async (
    dayOfWeek,
    date
) => {

    const response =
        await axiosClient.get(
            `/doctors/me/schedules/${dayOfWeek}`,
            {
                params:
                    date
                        ? { date }
                        : {},
            }
        );

    return response.data;
};


export const createDoctorSchedule =
    async (
        data
    ) => {

        const response =
            await axiosClient.post(
                "/doctors/me/schedules",
                data
            );

        return response.data;
    };


export const updateDoctorSchedule =
    async (
        dayOfWeek,
        effectiveFrom,
        data
    ) => {

        const response =
            await axiosClient.put(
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


export const deleteDoctorSchedule =
    async (
        dayOfWeek,
        effectiveFrom
    ) => {

        const response =
            await axiosClient.delete(
                `/doctors/me/schedules/${dayOfWeek}`,
                {
                    params: {
                        effectiveFrom,
                    },
                }
            );

        return response.data;
    };


/**
 * ============================================================================
 * DOCTOR LEAVE
 * ============================================================================
 */

export const getMyDoctorLeaves =
    async () => {

        const response =
            await axiosClient.get(
                "/doctors/leaves"
            );

        return response.data;
    };


export const getDoctorLeave =
    async (
        leaveDate
    ) => {

        const response =
            await axiosClient.get(
                `/doctors/leaves/${leaveDate}`
            );

        return response.data;
    };


export const createDoctorLeave =
    async (
        data
    ) => {

        const response =
            await axiosClient.post(
                "/doctors/leaves",
                data
            );

        return response.data;
    };


export const updateDoctorLeave =
    async (
        leaveDate,
        data
    ) => {

        const response =
            await axiosClient.patch(
                `/doctors/leaves/${leaveDate}`,
                data
            );

        return response.data;
    };


export const deleteDoctorLeave =
    async (
        leaveDate
    ) => {

        const response =
            await axiosClient.delete(
                `/doctors/leaves/${leaveDate}`
            );

        return response.data;
    };


/**
 * ============================================================================
 * DOCTOR APPOINTMENTS
 * ============================================================================
 */

export const getAllDoctorAppointments =
    async () => {

        const response =
            await axiosClient.get(
                "/doctors/appointments/all"
            );

        return response.data;
    };