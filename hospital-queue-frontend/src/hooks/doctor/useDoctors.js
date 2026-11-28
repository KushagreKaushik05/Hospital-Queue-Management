// import { useQuery } from "@tanstack/react-query";
// import { getAllDoctors } from "@/services/doctorService";
//
// export const useDoctors = () => {
//     return useQuery({
//         queryKey: ["doctors"],
//         queryFn: getAllDoctors
//     });
// };

import { useQuery } from "@tanstack/react-query";

import { searchDoctorsPaged } from "@/services/doctorService";


export const useDoctors = ({
                               page = 0,
                               size = 10,
                               search = "",
                               department = "",
                               specialization = "",
                           } = {}) => {

    return useQuery({
        queryKey: [
            "doctors",
            page,
            size,
            search,
            department,
            specialization,
        ],

        queryFn: () =>
            searchDoctorsPaged({
                page,
                size,
                search,
                department,
                specialization,
            }),

        placeholderData: (previousData) => previousData,
    });
};
