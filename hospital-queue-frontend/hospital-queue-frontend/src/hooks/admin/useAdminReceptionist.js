import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getAllReceptionists,
    getAdminReceptionistsPaged,
    searchAdminReceptionists,
    createReceptionist,
    deleteReceptionist,
} from "@/services/adminService";


// ============================================================
// RECEPTIONISTS - LEGACY
// ============================================================

export function useAdminReceptionists() {

    return useQuery({
        queryKey: [
            "admin-receptionists",
            "legacy",
        ],

        queryFn: getAllReceptionists,
    });
}


// ============================================================
// RECEPTIONISTS - PAGINATED
// ============================================================

export function useAdminReceptionistsPaged({
                                               page = 0,
                                               size = 10,
                                           } = {}) {

    return useQuery({

        queryKey: [
            "admin-receptionists",
            "paged",
            page,
            size,
        ],

        queryFn: () =>
            getAdminReceptionistsPaged({
                page,
                size,
            }),

        placeholderData: (previousData) =>
            previousData,
    });
}


// ============================================================
// RECEPTIONISTS - SEARCH + FILTER + PAGINATION
// ============================================================

export function useSearchAdminReceptionists({
                                                page = 0,
                                                size = 10,
                                                search = "",
                                                department = "",
                                                counterNumber = "",
                                                accountStatus = "",
                                            } = {}) {

    return useQuery({

        queryKey: [
            "admin-receptionists",
            "search",
            page,
            size,
            search,
            department,
            counterNumber,
            accountStatus,
        ],

        queryFn: () =>
            searchAdminReceptionists({
                page,
                size,
                search,
                department,
                counterNumber,
                accountStatus,
            }),

        placeholderData: (previousData) =>
            previousData,
    });
}


// ============================================================
// CREATE RECEPTIONIST
// ============================================================

export function useCreateReceptionist() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: createReceptionist,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: [
                    "admin-receptionists",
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
// DELETE / DEACTIVATE RECEPTIONIST
// ============================================================

export function useDeleteReceptionist() {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: deleteReceptionist,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: [
                    "admin-receptionists",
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