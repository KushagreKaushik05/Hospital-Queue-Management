import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";

import {
    getDoctorAppointments,
    getDoctorAppointmentsByStatus,
    startConsultation,
    completeAppointment,
} from "@/services/doctorAppointmentService";


// ============================================================
// GET DOCTOR APPOINTMENTS BY DATE
// ============================================================

export const useDoctorAppointments = (date) => {

    return useQuery({
        queryKey: [
            "doctor-appointments",
            date,
        ],

        queryFn: () =>
            getDoctorAppointments(date),

        enabled:
            Boolean(date),

        staleTime:
            30 * 1000,

        refetchOnWindowFocus:
            false,
    });
};


// ============================================================
// GET DOCTOR APPOINTMENTS BY STATUS
// ============================================================

export const useDoctorAppointmentsByStatus = (
    status
) => {

    return useQuery({
        queryKey: [
            "doctor-appointments-status",
            status,
        ],

        queryFn: () =>
            getDoctorAppointmentsByStatus(
                status
            ),

        enabled:
            Boolean(status) &&
            status !== "ALL",

        staleTime:
            30 * 1000,

        refetchOnWindowFocus:
            false,
    });
};


// ============================================================
// START CONSULTATION
// ============================================================

export const useStartConsultation = () => {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn:
        startConsultation,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: [
                    "doctor-appointments",
                ],
            });

            queryClient.invalidateQueries({
                queryKey: [
                    "doctor-appointments-status",
                ],
            });
        },
    });
};


// ============================================================
// COMPLETE APPOINTMENT
// ============================================================

export const useCompleteAppointment = () => {

    const queryClient =
        useQueryClient();

    return useMutation({

        mutationFn:
        completeAppointment,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: [
                    "doctor-appointments",
                ],
            });

            queryClient.invalidateQueries({
                queryKey: [
                    "doctor-appointments-status",
                ],
            });
        },
    });
};