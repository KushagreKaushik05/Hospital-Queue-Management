// import {
//     useMutation,
//     useQuery,
//     useQueryClient,
// } from "@tanstack/react-query";
//
// import {
//     getAllUsers,
//     getUserById,
//     createUser,
//     createDoctor,
//     createReceptionist,
//     getAllDoctors,
//     deleteDoctor,
//     getAllPatients,
//     deletePatient,
// } from "@/services/adminService";
//
//
// // ============================================================
// // USERS
// // ============================================================
//
// export function useAdminUsers() {
//
//     return useQuery({
//         queryKey: ["admin-users"],
//         queryFn: getAllUsers,
//     });
// }
//
//
// export function useAdminUser(userId) {
//
//     return useQuery({
//         queryKey: [
//             "admin-user",
//             userId,
//         ],
//         queryFn: () =>
//             getUserById(userId),
//
//         enabled: !!userId,
//     });
// }
//
//
// export function useCreateUser() {
//
//     const queryClient =
//         useQueryClient();
//
//     return useMutation({
//
//         mutationFn: createUser,
//
//         onSuccess: () => {
//
//             queryClient.invalidateQueries({
//                 queryKey: ["admin-users"],
//             });
//
//         },
//
//     });
// }
//
//
// // ============================================================
// // DOCTORS
// // ============================================================
//
// export function useAdminDoctors() {
//
//     return useQuery({
//
//         queryKey: [
//             "admin-doctors",
//         ],
//
//         queryFn: getAllDoctors,
//
//     });
// }
//
//
// export function useCreateDoctor() {
//
//     const queryClient =
//         useQueryClient();
//
//     return useMutation({
//
//         mutationFn: createDoctor,
//
//         onSuccess: () => {
//
//             queryClient.invalidateQueries({
//                 queryKey: [
//                     "admin-doctors",
//                 ],
//             });
//
//             queryClient.invalidateQueries({
//                 queryKey: [
//                     "admin-users",
//                 ],
//             });
//
//         },
//
//     });
// }
//
//
// export function useDeleteDoctor() {
//
//     const queryClient =
//         useQueryClient();
//
//     return useMutation({
//
//         mutationFn: deleteDoctor,
//
//         onSuccess: () => {
//
//             queryClient.invalidateQueries({
//                 queryKey: [
//                     "admin-doctors",
//                 ],
//             });
//
//             queryClient.invalidateQueries({
//                 queryKey: [
//                     "admin-users",
//                 ],
//             });
//
//         },
//
//     });
// }
//
//
// // ============================================================
// // RECEPTIONISTS
// // ============================================================
//
// export function useCreateReceptionist() {
//
//     const queryClient =
//         useQueryClient();
//
//     return useMutation({
//
//         mutationFn: createReceptionist,
//
//         onSuccess: () => {
//
//             queryClient.invalidateQueries({
//                 queryKey: [
//                     "admin-users",
//                 ],
//             });
//
//         },
//
//     });
// }
//
//
// // ============================================================
// // PATIENTS
// // ============================================================
//
// export function useAdminPatients() {
//
//     return useQuery({
//
//         queryKey: [
//             "admin-patients",
//         ],
//
//         queryFn: getAllPatients,
//
//     });
// }
//
//
// export function useDeletePatient() {
//
//     const queryClient =
//         useQueryClient();
//
//     return useMutation({
//
//         mutationFn: deletePatient,
//
//         onSuccess: () => {
//
//             queryClient.invalidateQueries({
//                 queryKey: [
//                     "admin-patients",
//                 ],
//             });
//
//             queryClient.invalidateQueries({
//                 queryKey: [
//                     "admin-users",
//                 ],
//             });
//
//         },
//
//     });
// }

import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getAllUsers,
    getUserById,
    createUser,
    createDoctor,
    createReceptionist,
    getAllDoctors,
    deleteDoctor,
    getAllPatients,
    deletePatient,
    getAdminUsersPaged,
} from "@/services/adminService";


// ============================================================
// USERS - LEGACY / NON-PAGINATED
// ============================================================

export function useAdminUsers() {

    return useQuery({
        queryKey: ["admin-users"],
        queryFn: getAllUsers,
    });
}


// ============================================================
// USERS - PAGINATED + SEARCH + FILTER
// ============================================================

export function useAdminUsersPaged({
                                       page = 0,
                                       size = 10,
                                       search = "",
                                       role = "",
                                       accountStatus = "",
                                       sortBy = "id",
                                       sortDirection = "asc",
                                   } = {}) {

    return useQuery({
        queryKey: [
            "admin-users",
            "paged",
            page,
            size,
            search,
            role,
            accountStatus,
            sortBy,
            sortDirection,
        ],

        queryFn: () =>
            getAdminUsersPaged({
                page,
                size,
                search,
                role,
                accountStatus,
                sortBy,
                sortDirection,
            }),

        placeholderData: (previousData) => previousData,
    });
}


export function useAdminUser(userId) {

    return useQuery({
        queryKey: [
            "admin-user",
            userId,
        ],
        queryFn: () => getUserById(userId),
        enabled: !!userId,
    });
}


export function useCreateUser() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createUser,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["admin-users"],
            });
        },
    });
}


// ============================================================
// DOCTORS
// ============================================================

export function useAdminDoctorsLegacy() {

    return useQuery({
        queryKey: ["admin-doctors-legacy"],
        queryFn: getAllDoctors,
    });
}


export function useCreateDoctor() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createDoctor,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["admin-doctors"],
            });

            queryClient.invalidateQueries({
                queryKey: ["admin-users"],
            });
        },
    });
}


export function useDeleteDoctor() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteDoctor,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["admin-doctors"],
            });

            queryClient.invalidateQueries({
                queryKey: ["admin-users"],
            });
        },
    });
}


// ============================================================
// RECEPTIONISTS
// ============================================================

export function useCreateReceptionist() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createReceptionist,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["admin-users"],
            });

            queryClient.invalidateQueries({
                queryKey: ["admin-receptionists"],
            });
        },
    });
}


// ============================================================
// PATIENTS
// ============================================================

export function useAdminPatientsLegacy() {

    return useQuery({
        queryKey: ["admin-patients-legacy"],
        queryFn: getAllPatients,
    });
}


export function useDeletePatient() {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deletePatient,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["admin-patients"],
            });

            queryClient.invalidateQueries({
                queryKey: ["admin-users"],
            });
        },
    });
}
