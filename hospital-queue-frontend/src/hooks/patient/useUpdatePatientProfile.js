import {
    useMutation,
    useQueryClient
} from "@tanstack/react-query";

import {
    updatePatientProfile
} from "@/services/patientService";


export function useUpdatePatientProfile() {

    const queryClient = useQueryClient();


    return useMutation({

        mutationFn: updatePatientProfile,

        onSuccess: () => {

            queryClient.invalidateQueries({
                queryKey: ["patient-profile"]
            });

        }

    });

}