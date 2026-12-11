
import { create } from "zustand";
import type { QRState } from "../types/qr.types";
import { generateTableQr, regenerateTableQr } from "../service/qrService";




export const useQRStore = create<QRState>((set) => ({
    qrCodes: {},
    loading: false,
    error: null,

    generateQR: async (branchId, tableId) => {
        set({ loading: true, error: null });

        try {
            const response = await generateTableQr(branchId, tableId);

            if (!response.success) {
                throw new Error(response.message || "QR generation failed");
            }

            set((state) => ({
                qrCodes: {
                    ...state.qrCodes,
                    [tableId]: response,
                },
                loading: false,
                error: null,
            }));
        } catch (error: any) {
            set({
                loading: false,
                error:
                    error.response?.data?.message ||
                    error.message ||
                    "Failed to generate QR",
            });

            throw error;
        }
    },
    regenerateQr: async (branchId, tableId) => {
        set({ loading: true, error: null })

        try {
            const response = await regenerateTableQr(branchId, tableId)
            if (!response.success) {
                throw new Error(response.message || "QR generation failed");
            }
            set((state) => ({
                qrCodes: {
                    ...state.qrCodes,
                    [tableId]: response,
                },
                loading: false,
                error: null,
            }));
        } catch (error: any) {
            set({
                loading: false,
                error:
                    error.response?.data?.message ||
                    error.message ||
                    "Failed to generate QR",
            });

            throw error;
        }

    },

    clearQR: (tableId) => {
        set((state) => {
            const updatedQRs = { ...state.qrCodes };
            delete updatedQRs[tableId];

            return { qrCodes: updatedQRs };
        });
    },
}));
