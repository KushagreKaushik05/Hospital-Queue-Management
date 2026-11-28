import { useQuery } from "@tanstack/react-query";

import { getAvailableSlots } from "@/services/slotService";


export function useAvailableSlots(
    doctorId,
    date
){

    return useQuery({

        queryKey:[
            "available-slots",
            doctorId,
            date
        ],


        queryFn:()=>
            getAvailableSlots(
                doctorId,
                date
            ),


        enabled:
            Boolean(doctorId && date)

    });

}