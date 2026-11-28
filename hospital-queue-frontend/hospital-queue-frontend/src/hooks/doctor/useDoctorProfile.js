import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getMyDoctorProfile,
    updateMyDoctorProfile,
} from "@/services/doctorService";

export const useDoctorProfile = () => {
    return useQuery({
        queryKey: ["doctor-profile"],
        queryFn: getMyDoctorProfile,
        staleTime: 5 * 60 * 1000,
        refetchOnWindowFocus: false,
    });
};

export const useUpdateDoctorProfile = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateMyDoctorProfile,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["doctor-profile"],
            });
        },
    });
};