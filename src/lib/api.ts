
import axios from "axios";

const STAFF_TOKEN_KEY = "dresto_staff_token";

// Restore token when the application loads or refreshes
let accessToken: string | null = sessionStorage.getItem(STAFF_TOKEN_KEY);

export const setAccessToken = (token: string | null) => {
    accessToken = token;

    if (token) {
        sessionStorage.setItem(STAFF_TOKEN_KEY, token);
    } else {
        sessionStorage.removeItem(STAFF_TOKEN_KEY);
    }
};

export const API = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URL,
    timeout: 15000,
});

API.interceptors.request.use((config) => {
    if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
});

export const customerAPI = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URL,
    timeout: 15000,
});
