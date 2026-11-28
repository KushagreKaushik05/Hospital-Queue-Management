import { jwtDecode } from "jwt-decode";

export function isTokenExpired(token) {
    if (!token) {
        return true;
    }

    try {
        const decoded = jwtDecode(token);

        return decoded.exp * 1000 < Date.now();
    } catch {
        return true;
    }
}

export function decodeToken(token) {
    if (!token) {
        return null;
    }

    try {
        return jwtDecode(token);
    } catch {
        return null;
    }
}