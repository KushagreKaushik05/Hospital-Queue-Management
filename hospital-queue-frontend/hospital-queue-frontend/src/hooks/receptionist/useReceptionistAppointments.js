import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getTodayReceptionAppointments,
    getWaitingReceptionAppointments,
    getReceptionAppointmentsByStatus,
    checkInAppointment,
    moveAppointmentToWaiting,
    markAppointmentNoShow,
    cancelReceptionAppointment,
} from "@/services/receptionistAppointmentService";


/* =========================================================
   TODAY'S APPOINTMENTS
========================================================= */

export const useTodayReceptionAppointments = () => {
    return useQuery({
        queryKey: [
            "reception",
            "appointments",
            "today",
        ],
        queryFn: getTodayReceptionAppointments,
        staleTime: 30 * 1000,
        refetchOnWindowFocus: false,
    });
};


/* =========================================================
   WAITING APPOINTMENTS
========================================================= */

export const useWaitingReceptionAppointments = () => {
    return useQuery({
        queryKey: [
            "reception",
            "appointments",
            "waiting",
        ],
        queryFn: getWaitingReceptionAppointments,
        staleTime: 10 * 1000,
        refetchOnWindowFocus: false,
    });
};


/* =========================================================
   APPOINTMENTS BY STATUS
========================================================= */

export const useReceptionAppointmentsByStatus = (status) => {
    return useQuery({
        queryKey: [
            "reception",
            "appointments",
            "status",
            status,
        ],

        queryFn: () =>
            getReceptionAppointmentsByStatus(status),

        enabled:
            Boolean(status) &&
            status !== "ALL",

        staleTime: 30 * 1000,

        refetchOnWindowFocus: false,
    });
};


/* =========================================================
   CHECK IN
   BOOKED -> CHECKED_IN
========================================================= */

export const useCheckInAppointment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: checkInAppointment,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "reception",
                    "appointments",
                ],
            });
        },
    });
};


/* =========================================================
   MOVE TO WAITING
   CHECKED_IN -> WAITING
========================================================= */

export const useMoveAppointmentToWaiting = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: moveAppointmentToWaiting,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "reception",
                    "appointments",
                ],
            });
        },
    });
};


/* =========================================================
   NO SHOW
========================================================= */

export const useMarkAppointmentNoShow = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: markAppointmentNoShow,

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "reception",
                    "appointments",
                ],
            });
        },
    });
};


/* =========================================================
   CANCEL
========================================================= */

export const useCancelReceptionAppointment = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         appointmentNumber,
                         data,
                     }) =>
            cancelReceptionAppointment(
                appointmentNumber,
                data
            ),

        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: [
                    "reception",
                    "appointments",
                ],
            });
        },
    });
};
// =========================================================
// COMPATIBILITY ALIASES
// =========================================================

export const useTodayAppointments = useTodayReceptionAppointments;

export const useWaitingAppointments = useWaitingReceptionAppointments;

export const useAppointmentsByStatus = useReceptionAppointmentsByStatus;

export const useCheckIn = useCheckInAppointment;

export const useMoveToWaiting = useMoveAppointmentToWaiting;

export const useMarkNoShow = useMarkAppointmentNoShow;

export const useCancelAppointment = useCancelReceptionAppointment;