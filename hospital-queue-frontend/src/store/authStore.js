// import { create } from "zustand";
//
// import STORAGE_KEYS from "@/constants/storage";
//
// import { setToken, clearToken } from "@/utils/token";
// import { getToken } from "@/utils/token";
// import { isTokenExpired } from "@/utils/tokenUtils";
//
// const storedToken = getToken();
//
// const storedUser = JSON.parse(
//     localStorage.getItem(STORAGE_KEYS.USER)
// );
//
// if (storedToken && isTokenExpired(storedToken)) {
//     clearToken();
//     localStorage.removeItem(STORAGE_KEYS.USER);
// }
//
// const useAuthStore = create((set) => ({
//     user: isTokenExpired(storedToken) ? null : storedUser,
//
//     token: isTokenExpired(storedToken) ? null : storedToken,
//
//     isAuthenticated:
//         !!storedToken && !isTokenExpired(storedToken),
//
//     login: (response) => {
//         const user = {
//             userId: response.userId,
//             fullName: response.fullName,
//             email: response.email,
//             role: response.role,
//         };
//
//         setToken(response.token);
//         localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
//
//         set({
//             token: response.token,
//             user,
//             isAuthenticated: true,
//         });
//     },
//
//     logout: () => {
//         clearToken();
//         localStorage.removeItem(STORAGE_KEYS.USER);
//
//         set({
//             token: null,
//             user: null,
//             isAuthenticated: false,
//         });
//     },
// }));
//
// export default useAuthStore;
import { create } from "zustand";

import {
    getToken,
    setToken,
    clearToken,
} from "@/utils/token";


const getStoredUser = () => {

    try {

        const storedUser =
            localStorage.getItem("user");

        if (!storedUser) {
            return null;
        }

        return JSON.parse(storedUser);

    } catch (error) {

        console.error(
            "Failed to read stored user:",
            error
        );

        localStorage.removeItem("user");

        return null;
    }
};


const useAuthStore = create((set) => ({

    token: getToken(),

    user: getStoredUser(),


    isAuthenticated: !!getToken(),


    login: (response) => {

        if (!response?.token) {

            console.error(
                "Login response does not contain a token:",
                response
            );

            return false;
        }


        const user = {

            userId:
            response.userId,

            fullName:
            response.fullName,

            email:
            response.email,

            role:
            response.role,
        };


        // Save JWT
        setToken(
            response.token
        );


        // Save user
        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );


        // Update Zustand state
        set({

            token:
            response.token,

            user,

            isAuthenticated:
                true,
        });


        return true;
    },


    logout: () => {

        clearToken();

        localStorage.removeItem(
            "user"
        );


        set({

            token: null,

            user: null,

            isAuthenticated:
                false,
        });
    },


}));


export default useAuthStore;