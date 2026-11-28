import { useMutation } from "@tanstack/react-query";

import { bookAppointment } from "@/services/appointmentService";


export function useBookAppointment(){

    return useMutation({

        mutationFn:bookAppointment

    });
}