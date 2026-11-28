import {
    useMutation,
    useQueryClient,
} from "@tanstack/react-query";

import {
    cancelAppointment,
} from "@/services/appointmentService";


export function useCancelAppointment() {

    const queryClient =
        useQueryClient();


    return useMutation({

        mutationFn: ({
                         appointmentNumber,
                         cancellationReason,
                     }) => {

            return cancelAppointment(
                appointmentNumber,
                {
                    cancellationReason:
                        cancellationReason.trim(),
                }
            );
        },


        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: [
                    "my-appointments",
                ],
            });

            queryClient.invalidateQueries({
                queryKey: [
                    "patient-appointments",
                ],
            });
        },

    });
}