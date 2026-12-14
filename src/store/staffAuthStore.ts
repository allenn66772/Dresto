
import { create } from "zustand";
import type { Staff, StaffLoginRequest } from "../types/staff.types";
import { loginStaff } from "../service/staffAuthService";
import { setAccessToken } from "../lib/api";
import { useNavigate } from "react-router-dom";


interface StaffAuthState {
    staff: Staff | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;

    login: (payload: StaffLoginRequest) => Promise<void>;
    logout: () => void;
    clearError: () => void;
}


export const useStaffAuthStore = create<StaffAuthState>((set) => ({
    
    staff: null,
    isAuthenticated: false,
    loading: false,
    error: null,

    login: async (payload) => {
        set({ loading: true, error: null });

        try {
            const response = await loginStaff(payload);

            setAccessToken(response.token);

            set({
                staff: response.staff,
                isAuthenticated: true,
                loading: false,
                error: null,
            });
            
            
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Staff login failed. Please try again.";

            set({
                staff: null,
                isAuthenticated: false,
                loading: false,
                error: message,
            });

            setAccessToken(null);

            throw error;
        }
    },

    logout: () => {
        setAccessToken(null);

        set({
            staff: null,
            isAuthenticated: false,
            loading: false,
            error: null,
        });
    },

    clearError: () => {
        set({ error: null });
    },
}));
