// import axios from "axios";
//
// import { API_BASE_URL } from "@/config/env";
//
// import {
//     getToken,
//     clearToken,
// } from "@/utils/token";
//
// import useAuthStore from "@/store/authStore";
//
// const axiosClient = axios.create({
//     baseURL: API_BASE_URL,
//
//     headers: {
//         "Content-Type": "application/json",
//     },
// });
//
//
// /*
// |--------------------------------------------------------------------------
// | PUBLIC AUTH ENDPOINTS
// |--------------------------------------------------------------------------
// |
// | These endpoints must never receive an existing JWT.
// |
// | This is especially important when:
// |
// | 1. User logs out
// | 2. User opens Register
// | 3. An expired/old token is still present
// | 4. A different role was previously logged in
// |
// */
//
// const PUBLIC_AUTH_ENDPOINTS = [
//     "/auth/login",
//     "/auth/register",
// ];
//
//
// function isPublicAuthRequest(url) {
//
//     if (!url) {
//         return false;
//     }
//
//     return PUBLIC_AUTH_ENDPOINTS.some(
//         (endpoint) =>
//             url === endpoint ||
//             url.endsWith(endpoint)
//     );
// }
//
//
// /*
// |--------------------------------------------------------------------------
// | REQUEST INTERCEPTOR
// |--------------------------------------------------------------------------
// */
//
// axiosClient.interceptors.request.use(
//
//     (config) => {
//
//         /*
//          * Never attach JWT to login/register.
//          */
//         if (isPublicAuthRequest(config.url)) {
//
//             if (config.headers) {
//                 delete config.headers.Authorization;
//             }
//
//             return config;
//         }
//
//
//         /*
//          * Attach JWT to protected requests.
//          */
//         const token = getToken();
//
//         if (token) {
//
//             config.headers =
//                 config.headers || {};
//
//             config.headers.Authorization =
//                 `Bearer ${token}`;
//         }
//
//         return config;
//     },
//
//     (error) =>
//         Promise.reject(error)
// );
//
//
// /*
// |--------------------------------------------------------------------------
// | RESPONSE INTERCEPTOR
// |--------------------------------------------------------------------------
// */
//
// axiosClient.interceptors.response.use(
//
//     (response) =>
//         response,
//
//     (error) => {
//
//         /*
//          * Do NOT logout/redirect when authentication
//          * endpoints themselves return an error.
//          *
//          * Login/register errors should be handled
//          * by their respective pages.
//          */
//
//         const requestUrl =
//             error.config?.url;
//
//         const isPublicAuthRequest =
//             isPublicAuthRequestUrl(
//                 requestUrl
//             );
//
//         if (
//             error.response?.status === 401 &&
//             !isPublicAuthRequest
//         ) {
//
//             clearToken();
//
//             useAuthStore
//                 .getState()
//                 .logout();
//
//             window.location.replace(
//                 "/login"
//             );
//         }
//
//         return Promise.reject(error);
//     }
// );
//
//
// /*
// |--------------------------------------------------------------------------
// | HELPER
// |--------------------------------------------------------------------------
// */
//
// function isPublicAuthRequestUrl(url) {
//
//     if (!url) {
//         return false;
//     }
//
//     return PUBLIC_AUTH_ENDPOINTS.some(
//         (endpoint) =>
//             url === endpoint ||
//             url.endsWith(endpoint)
//     );
// }
//
//
// export default axiosClient;

import axios from "axios";

import { API_BASE_URL } from "@/config/env";

import {
    getToken,
    clearToken,
} from "@/utils/token";

import useAuthStore from "@/store/authStore";

const axiosClient = axios.create({
    baseURL: API_BASE_URL,

    headers: {
        "Content-Type": "application/json",
    },
});


/*
|--------------------------------------------------------------------------
| PUBLIC AUTH ENDPOINTS
|--------------------------------------------------------------------------
|
| These endpoints must never receive an existing JWT.
|
| This is especially important when:
|
| 1. User logs out
| 2. User opens Register
| 3. An expired/old token is still present
| 4. A different role was previously logged in
|
*/

const PUBLIC_AUTH_ENDPOINTS = [
    "/auth/login",
    "/auth/register",
];


function isPublicAuthRequest(url) {

    if (!url) {
        return false;
    }

    return PUBLIC_AUTH_ENDPOINTS.some(
        (endpoint) =>
            url === endpoint ||
            url.endsWith(endpoint)
    );
}


/*
|--------------------------------------------------------------------------
| REQUEST INTERCEPTOR
|--------------------------------------------------------------------------
*/

axiosClient.interceptors.request.use(

    (config) => {

        /*
         * Never attach JWT to login/register.
         */
        if (isPublicAuthRequest(config.url)) {

            if (config.headers) {
                delete config.headers.Authorization;
            }

            return config;
        }


        /*
         * Attach JWT to protected requests.
         */
        const token = getToken();

        if (token) {

            config.headers =
                config.headers || {};

            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    },

    (error) =>
        Promise.reject(error)
);


/*
|--------------------------------------------------------------------------
| RESPONSE INTERCEPTOR
|--------------------------------------------------------------------------
*/

axiosClient.interceptors.response.use(

    (response) => {

        /*
         * The backend now returns successful responses using:
         *
         * { timestamp, status, message, data, path }
         *
         * Unwrap `data` centrally so existing services can continue
         * returning `response.data` without every page having to know
         * about the global response envelope.
         *
         * Defensive check keeps this client compatible with any
         * temporarily unwrapped/legacy backend response.
         */
        if (
            response.data &&
            typeof response.data === "object" &&
            Object.prototype.hasOwnProperty.call(
                response.data,
                "data"
            )
        ) {
            response.data = response.data.data;
        }

        return response;
    },

    (error) => {

        /*
         * Do NOT logout/redirect when authentication
         * endpoints themselves return an error.
         * Login/register errors should be handled
         * by their respective pages.
         */

        const requestUrl =
            error.config?.url;

        const isPublicAuthRequest =
            isPublicAuthRequestUrl(
                requestUrl
            );

        if (
            error.response?.status === 401 &&
            !isPublicAuthRequest
        ) {

            clearToken();

            useAuthStore
                .getState()
                .logout();

            window.location.replace(
                "/login"
            );
        }

        return Promise.reject(error);
    }
);


/*
|--------------------------------------------------------------------------
| HELPER
|--------------------------------------------------------------------------
*/

function isPublicAuthRequestUrl(url) {

    if (!url) {
        return false;
    }

    return PUBLIC_AUTH_ENDPOINTS.some(
        (endpoint) =>
            url === endpoint ||
            url.endsWith(endpoint)
    );
}


export default axiosClient;