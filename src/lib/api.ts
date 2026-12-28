
import axios from "axios";

const STAFF_TOKEN_KEY = "dresto_staff_token";
const CUSTOMER_TOKEN_KEY = "dresto_customer_session_token";

let accessToken: string | null = sessionStorage.getItem(STAFF_TOKEN_KEY);
let customerSessionToken: string | null = sessionStorage.getItem(CUSTOMER_TOKEN_KEY);

// Staff token
export const setAccessToken = (token: string | null) => {
    accessToken = token;

    if (token) {
        sessionStorage.setItem(STAFF_TOKEN_KEY, token);
    } else {
        sessionStorage.removeItem(STAFF_TOKEN_KEY);
    }
};

// Customer QR session token
export const setCustomerSessionToken = (token: string | null) => {
    customerSessionToken = token;

    if (token) {
        sessionStorage.setItem(CUSTOMER_TOKEN_KEY, token);
    } else {
        sessionStorage.removeItem(CUSTOMER_TOKEN_KEY);
    }
};

// Owner and staff API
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

// Customer API
export const customerAPI = axios.create({
    baseURL: import.meta.env.VITE_SERVER_URL,
    timeout: 15000,
});

customerAPI.interceptors.request.use((config) => {
    if (customerSessionToken) {
        config.headers.Authorization = `Bearer ${customerSessionToken}`;
    }

    return config;
});
