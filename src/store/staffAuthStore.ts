
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { Staff, StaffLoginRequest } from "../types/staff.types";
import { loginStaff } from "../service/staffAuthService";
import { setAccessToken } from "../lib/api";
import { connectStaffSocket, disconnectStaffSocket } from "../lib/socket";

interface StaffAuthState {
    staff: Staff | null;
    token: string | null;
    isAuthenticated: boolean;
    loading: boolean;
    error: string | null;

    login: (payload: StaffLoginRequest) => Promise<void>;
    logout: () => void;
    clearError: () => void;
}

export const useStaffAuthStore = create<StaffAuthState>()(
    persist(
        (set) => ({
            staff: null,
            token: null,
            isAuthenticated: false,
            loading: false,
            error: null,

            login: async (payload) => {
                set({ loading: true, error: null });

                try {
                    const response = await loginStaff(payload);

                    setAccessToken(response.token);
                    connectStaffSocket(response.token)

                    set({
                        staff: response.staff,
                        token: response.token,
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
                        token: null,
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
                disconnectStaffSocket()

                set({
                    staff: null,
                    token: null,
                    isAuthenticated: false,
                    loading: false,
                    error: null,
                });
            },

            clearError: () => {
                set({ error: null });
            },
        }),
        {
            name: "dresto-staff-auth",
            storage: createJSONStorage(() => sessionStorage),

            // Do not persist loading or error state.
            partialize: (state) => ({
                staff: state.staff,
                token: state.token,
                isAuthenticated: state.isAuthenticated,
            }),

            // Restore the API access token after a page refresh.
            onRehydrateStorage: () => (state, error) => {
                if (error) {
                    console.error("Staff auth hydration failed:", error);
                    return;
                }

                if (state?.token && state.isAuthenticated) {
                    setAccessToken(state.token);
                    connectStaffSocket(state.token);

                    console.log("Staff session restored. Socket reconnecting...");
                }
            },
        }
    )
);
