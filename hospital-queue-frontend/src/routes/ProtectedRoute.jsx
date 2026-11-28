import { Navigate } from "react-router-dom";
import { useEffect } from "react";

import useAuthStore from "@/store/authStore";

import ROUTES from "@/constants/routes";

import { getToken } from "@/utils/token";
import { isTokenExpired } from "@/utils/tokenUtils";

function ProtectedRoute({
                            children,
                            allowedRoles,
                        }) {
    const user = useAuthStore(
        (state) => state.user
    );

    const logout = useAuthStore(
        (state) => state.logout
    );

    const token = getToken();

    const expired =
        !token ||
        isTokenExpired(token);

    useEffect(() => {
        if (expired) {
            logout();
        }
    }, [expired, logout]);

    if (expired) {
        return (
            <Navigate
                to={ROUTES.LOGIN}
                replace
            />
        );
    }

    if (
        allowedRoles?.length > 0 &&
        !allowedRoles.includes(
            user?.role
        )
    ) {
        return (
            <Navigate
                to={ROUTES.LOGIN}
                replace
            />
        );
    }

    return children;
}

export default ProtectedRoute;