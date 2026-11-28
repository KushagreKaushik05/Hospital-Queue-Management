import { useQuery } from "@tanstack/react-query";

import {
    getMyReceptionistProfile,
} from "@/services/receptionistService";

export const useReceptionistProfile = () => {
    return useQuery({
        queryKey: ["receptionist-profile"],
        queryFn: getMyReceptionistProfile,

        staleTime: 5 * 60 * 1000,

        refetchOnWindowFocus: false,
    });
};