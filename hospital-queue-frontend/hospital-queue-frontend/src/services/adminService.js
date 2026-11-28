import axiosClient from "@/api/axiosClient";

// ============================================================
// EXISTING ADMIN USER APIs
// ============================================================

export const getAllUsers = async () => {

    const response =
        await axiosClient.get(
            "/admin/users"
        );

    return response.data;
};


export const getUserById = async (
    id
) => {

    const response =
        await axiosClient.get(
            `/admin/users/${id}`
        );

    return response.data;
};


export const createUser = async (
    payload
) => {

    const response =
        await axiosClient.post(
            "/admin/users",
            payload
        );

    return response.data;
};


export const deactivateUser = async (
    id
) => {

    const response =
        await axiosClient.patch(
            `/admin/users/${id}/deactivate`
        );

    return response.data;
};


export const reactivateUser = async (
    id
) => {

    const response =
        await axiosClient.patch(
            `/admin/users/${id}/reactivate`
        );

    return response.data;
};


// ============================================================
// ADMIN USERS - PAGINATED + SEARCH + FILTER
// ============================================================

export const getAdminUsersPaged = async ({
                                             page = 0,
                                             size = 10,
                                             search = "",
                                             role = "",
                                             accountStatus = "",
                                             sortBy = "id",
                                             sortDirection = "asc",
                                         } = {}) => {

    const response =
        await axiosClient.get(
            "/admin/users/search",
            {
                params: {

                    page,

                    size,

                    ...(search
                        ? { search }
                        : {}),

                    ...(role
                        ? { role }
                        : {}),

                    ...(accountStatus
                        ? { accountStatus }
                        : {}),

                    sortBy,

                    sortDirection,
                },
            }
        );

    return response.data;
};


// ============================================================
// DOCTOR APIs
// ============================================================

// ------------------------------------------------------------
// CREATE DOCTOR
// ------------------------------------------------------------

export const createDoctor = async (
    payload
) => {

    const response =
        await axiosClient.post(
            "/admin/doctors",
            payload
        );

    return response.data;
};


// ------------------------------------------------------------
// GET ALL DOCTORS - LEGACY
// ------------------------------------------------------------

export const getAllDoctors = async () => {

    const response =
        await axiosClient.get(
            "/doctors"
        );

    return response.data;
};


// ------------------------------------------------------------
// GET DOCTORS - PAGINATED + SEARCH + FILTER
// ------------------------------------------------------------

export const getAdminDoctorsPaged = async ({
                                               page = 0,
                                               size = 10,
                                               search = "",
                                               department = "",
                                               specialization = "",
                                           } = {}) => {

    const response =
        await axiosClient.get(
            "/doctors/search",
            {
                params: {

                    page,

                    size,

                    ...(search
                        ? { search }
                        : {}),

                    ...(department
                        ? { department }
                        : {}),

                    ...(specialization
                        ? { specialization }
                        : {}),
                },
            }
        );

    return response.data;
};


// ------------------------------------------------------------
// DELETE / DEACTIVATE DOCTOR
// ------------------------------------------------------------

export const deleteDoctor = async (
    doctorId
) => {

    const response =
        await axiosClient.delete(
            `/admin/doctors/${doctorId}`
        );

    return response.data;
};


// ============================================================
// PATIENT APIs
// ============================================================

export const getAllPatients = async () => {

    const response =
        await axiosClient.get(
            "/patients"
        );

    return response.data;
};


export const getAdminPatientsPaged = async ({
                                                page = 0,
                                                size = 10,
                                                search = "",
                                                gender = "",
                                                bloodGroup = "",
                                            } = {}) => {

    const response =
        await axiosClient.get(
            "/patients/paged",
            {
                params: {

                    page,

                    size,

                    ...(search
                        ? { search }
                        : {}),

                    ...(gender
                        ? { gender }
                        : {}),

                    ...(bloodGroup
                        ? { bloodGroup }
                        : {}),
                },
            }
        );

    return response.data;
};


export const deletePatient = async (
    patientId
) => {

    const response =
        await axiosClient.delete(
            `/patients/${patientId}`
        );

    return response.data;
};


// ============================================================
// RECEPTIONIST APIs
// ============================================================

// ------------------------------------------------------------
// CREATE RECEPTIONIST
// ------------------------------------------------------------

export const createReceptionist = async (
    payload
) => {

    const response =
        await axiosClient.post(
            "/admin/receptionists",
            payload
        );

    return response.data;
};


// ------------------------------------------------------------
// GET ALL RECEPTIONISTS - LEGACY
// ------------------------------------------------------------

export const getAllReceptionists = async () => {

    const response =
        await axiosClient.get(
            "/receptionists"
        );

    return response.data;
};


// ------------------------------------------------------------
// GET RECEPTIONISTS - PAGINATED
// ------------------------------------------------------------

export const getAdminReceptionistsPaged = async ({
                                                     page = 0,
                                                     size = 10,
                                                 } = {}) => {

    const response =
        await axiosClient.get(
            "/receptionists/paged",
            {
                params: {

                    page,

                    size,
                },
            }
        );

    return response.data;
};


// ------------------------------------------------------------
// SEARCH + FILTER + PAGINATION
// ------------------------------------------------------------

export const searchAdminReceptionists = async ({
                                                   page = 0,
                                                   size = 10,
                                                   search = "",
                                                   department = "",
                                                   counterNumber = "",
                                                   accountStatus = "",
                                               } = {}) => {

    const response =
        await axiosClient.get(
            "/receptionists/search",
            {
                params: {

                    page,

                    size,

                    ...(search
                        ? { search }
                        : {}),

                    ...(department
                        ? { department }
                        : {}),

                    ...(counterNumber
                        ? { counterNumber }
                        : {}),

                    ...(accountStatus
                        ? { accountStatus }
                        : {}),
                },
            }
        );

    return response.data;
};


// ------------------------------------------------------------
// DELETE / DEACTIVATE RECEPTIONIST
// ------------------------------------------------------------

export const deleteReceptionist = async (
    receptionistId
) => {

    const response =
        await axiosClient.delete(
            `/receptionists/${receptionistId}`
        );

    return response.data;
};