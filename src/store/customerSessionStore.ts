
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { QRValidationResponse } from "../types/qr.types";
import { validateQrAPI } from "../service/CustomerService";
import { setCustomerSessionToken } from "../lib/api";


interface CustomerSessionState {
    sessionToken: string | null;
    sessionId: string | null;
    expiresAt: string | null;

    restaurant: QRValidationResponse["restaurant"] | null;
    table: QRValidationResponse["table"] | null;

    loading: boolean;
    error: string | null;

    validateQR: (token: string) => Promise<void>;
    clearSession: () => void;
}

export const useCustomerSessionStore =
    create<CustomerSessionState>()(
        persist(
            (set) => ({
                sessionToken: null,
                sessionId: null,
                expiresAt: null,

                restaurant: null,
                table: null,

                loading: false,
                error: null,

                validateQR: async (token) => {
                    set({
                        loading: true,
                        error: null,
                    });

                    try {
                        const response = await validateQrAPI(token);

                        if (!response.success || !response.sessionToken) {
                            throw new Error(
                                response.message || "QR validation failed"
                            );
                        }

                        set({
                            sessionToken: response.sessionToken,
                            sessionId: response.session.id,
                            expiresAt: response.session.expiresAt,

                            restaurant: response.restaurant,
                            table: response.table,

                            loading: false,
                            error: null,
                        });
                        setCustomerSessionToken(response.sessionToken);
                    } catch (error: unknown) {
                        const message =
                            error instanceof Error
                                ? error.message
                                : "Unable to validate QR code";

                        set({
                            loading: false,
                            error: message,
                        });

                        throw error;
                    }
                },

                clearSession: () => {
                    set({
                        sessionToken: null,
                        sessionId: null,
                        expiresAt: null,
                        restaurant: null,
                        table: null,
                        loading: false,
                        error: null,
                    });
                    setCustomerSessionToken(null);
                },
            }),
            {
                name: "dresto-customer-session",
                storage: createJSONStorage(() => sessionStorage),
                onRehydrateStorage: () => (state) => {
                    setCustomerSessionToken(state?.sessionToken ?? null);
                },

                partialize: (state) => ({
                    sessionToken: state.sessionToken,
                    sessionId: state.sessionId,
                    expiresAt: state.expiresAt,
                    restaurant: state.restaurant,
                    table: state.table,
                }),
            }
        )
    );
