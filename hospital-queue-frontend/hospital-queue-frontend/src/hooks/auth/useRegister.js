import {
    useMutation,
} from "@tanstack/react-query";

import {
    registerPatient,
} from "@/services/authService";


export function useRegister() {

    return useMutation({
        mutationFn: registerPatient,
    });
}