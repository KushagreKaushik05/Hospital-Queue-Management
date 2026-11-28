import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getAllDoctors,
    getAdminDoctorsPaged,
    createDoctor,
    deleteDoctor,
} from "@/services/adminService";


// ============================================================
// DOCTORS - PAGINATED + SEARCH + FILTER
// ============================================================

export function useAdminDoctorsPaged({
                                         page = 0,
                                         size = 10,
                                         search = "",
                                         department = "",
                                         specialization = "",
                                     } = {}) {

    return useQuery({

        queryKey: [
            "admin-doctors",
            "paged",
            page,
            size,
            search,
            department,
            specialization,
        ],

        queryFn: () =>
            getAdminDoctorsPaged({
                page,
                size,
                search,
                department,
                specialization,
            }),

        placeholderData: (previousData) =>
            previousData,
    });
}


// ============================================================
// LEGACY - KEPT FOR INTERNAL COMPATIBILITY
// ============================================================

export function useAdminDoctors() {

    return useQuery({

        queryKey: [
            "admin-doctors",
        ],

        queryFn:
        getAllDoctors,

    });
}


// ============================================================
// CREATE DOCTOR
// ============================================================

export function useCreateDoctor() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn:
        createDoctor,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: [
                    "admin-doctors",
                ],
            });

            queryClient.invalidateQueries({
                queryKey: [
                    "admin-users",
                ],
            });

        },

    });
}


// ============================================================
// DELETE / DEACTIVATE DOCTOR
// ============================================================

export function useDeleteDoctor() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn:
        deleteDoctor,

        onSuccess: async () => {

            /*
             * Invalidate ALL admin-doctor queries.
             *
             * This includes:
             *
             * ["admin-doctors"]
             *
             * ["admin-doctors", "paged", ...]
             *
             * so the UI gets the updated account status.
             */

            await queryClient.invalidateQueries({
                queryKey: [
                    "admin-doctors",
                ],
            });


            await queryClient.invalidateQueries({
                queryKey: [
                    "admin-users",
                ],
            });

        },

    });
}