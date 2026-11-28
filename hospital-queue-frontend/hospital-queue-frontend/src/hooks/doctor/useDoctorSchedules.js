import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getMySchedules,
    getDoctorSchedule,
    createDoctorSchedule,
    updateDoctorSchedule,
    deleteDoctorSchedule,
} from "@/services/doctorScheduleService";

export const useDoctorSchedules = () => {
    return useQuery({
        queryKey: ["doctor-schedules"],
        queryFn: getMySchedules,
    });
};

export const useDoctorSchedule = (
    dayOfWeek,
    date
) => {
    return useQuery({
        queryKey: [
            "doctor-schedule",
            dayOfWeek,
            date,
        ],

        queryFn: () =>
            getDoctorSchedule(
                dayOfWeek,
                date
            ),

        enabled: Boolean(dayOfWeek),
    });
};

export const useCreateDoctorSchedule = () => {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createDoctorSchedule,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["doctor-schedules"],
            });
        },
    });
};

export const useUpdateDoctorSchedule = () => {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: updateDoctorSchedule,

        onSuccess: (_, variables) => {

            queryClient.invalidateQueries({
                queryKey: ["doctor-schedules"],
            });

            queryClient.invalidateQueries({
                queryKey: [
                    "doctor-schedule",
                    variables.dayOfWeek,
                ],
            });
        },
    });
};

export const useDeleteDoctorSchedule = () => {

    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteDoctorSchedule,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["doctor-schedules"],
            });
        },
    });
};