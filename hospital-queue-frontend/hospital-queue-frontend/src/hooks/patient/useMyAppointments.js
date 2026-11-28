import { useQuery } from "@tanstack/react-query";

import {
    getMyAppointments
} from "@/services/appointmentService";


export function useMyAppointments() {

    return useQuery({

        queryKey: [
            "my-appointments"
        ],

        queryFn: getMyAppointments

    });

}