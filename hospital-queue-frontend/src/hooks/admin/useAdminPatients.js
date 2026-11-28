// import {
//     useMutation,
//     useQuery,
//     useQueryClient,
// } from "@tanstack/react-query";
//
// import {
//     deletePatient,
//     getAllPatients,
// } from "@/services/adminService";
//
//
// export function useAdminPatients() {
//     return useQuery({
//         queryKey: ["admin-patients"],
//         queryFn: getAllPatients,
//     });
// }
//
//
// export function useDeletePatient() {
//     const queryClient =
//         useQueryClient();
//
//     return useMutation({
//         mutationFn: deletePatient,
//
//         onSuccess: () => {
//             queryClient.invalidateQueries({
//                 queryKey: ["admin-patients"],
//             });
//
//             queryClient.invalidateQueries({
//                 queryKey: ["admin-users"],
//             });
//         },
//     });
// }
import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getAllPatients,
    getAdminPatientsPaged,
    deletePatient,
} from "@/services/adminService";


// ============================================================
// PATIENTS - PAGINATED + SEARCH + FILTER
// ============================================================

export function useAdminPatientsPaged({
                                          page = 0,
                                          size = 10,
                                          search = "",
                                          gender = "",
                                          bloodGroup = "",
                                      } = {}) {

    return useQuery({
        queryKey: [
            "admin-patients",
            "paged",
            page,
            size,
            search,
            gender,
            bloodGroup,
        ],

        queryFn: () =>
            getAdminPatientsPaged({
                page,
                size,
                search,
                gender,
                bloodGroup,
            }),

        placeholderData: (previousData) => previousData,
    });
}


// ============================================================
// LEGACY - KEPT FOR INTERNAL COMPATIBILITY
// ============================================================

export function useAdminPatients() {

    return useQuery({
        queryKey: ["admin-patients"],
        queryFn: getAllPatients,
    });
}


// ============================================================
// DELETE PATIENT
// ============================================================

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
