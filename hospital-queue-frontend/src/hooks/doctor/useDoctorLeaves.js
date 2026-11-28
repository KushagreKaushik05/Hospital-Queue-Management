import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getMyLeaves,
    createLeave,
    updateLeave,
    deleteLeave,
} from "@/services/doctorLeaveService";


export const useDoctorLeaves = () => {

    return useQuery({
        queryKey: ["doctor-leaves"],
        queryFn: getMyLeaves,
    });
};


export const useCreateDoctorLeave = () => {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: createLeave,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["doctor-leaves"],
            });
        },
    });
};


export const useUpdateDoctorLeave = () => {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: updateLeave,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["doctor-leaves"],
            });
        },
    });
};


export const useDeleteDoctorLeave = () => {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn: deleteLeave,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["doctor-leaves"],
            });
        },
    });
};