
import { useQuery } from "@tanstack/react-query";

import { getAppointmentDetails } from "@/services/appointmentService";

export function useAppointmentDetails(appointmentNumber) {

    return useQuery({
        queryKey: [
            "appointment-details",
            appointmentNumber
        ],

        queryFn: () =>
            getAppointmentDetails(
                appointmentNumber
            ),

        enabled: !!appointmentNumber
    });

}