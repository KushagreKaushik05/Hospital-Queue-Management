import { useQuery } from "@tanstack/react-query";

import { getPatientProfile } from "@/services/patientService";


export function usePatientProfile() {

    return useQuery({

        queryKey: ["patient-profile"],

        queryFn: getPatientProfile

    });

}