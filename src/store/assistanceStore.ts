
import { create } from "zustand";
import type { AssistanceRequest } from "../types/assistance.types";
import { getAssistanceRequests, updateAssistanceRequest } from "../service/assistanceService";
import { getStaffSocket } from "../lib/socket";



interface AssistanceState {
    requests: AssistanceRequest[];
    loading: boolean;
    error: string | null;

    fetchRequests: (status?: string) => Promise<void>;

    updateRequestStatus: (
        requestId: string,
        status: "acknowledged" | "completed" | "cancelled"
    ) => Promise<void>;

    addNewRequest: (request: AssistanceRequest) => void;

    updateRequestFromSocket: (request: AssistanceRequest) => void;

    connectAssistanceListeners: () => void;
    disconnectAssistanceListeners: () => void;

    clearError: () => void;
}

export const useAssistanceStore = create<AssistanceState>((set, get) => ({
    requests: [],
    loading: false,
    error: null,

    fetchRequests: async (status) => {
        set({ loading: true, error: null });

        try {
            const response = await getAssistanceRequests(status);

            set({
                requests: response.requests,
                loading: false,
            });
        } catch (error: any) {
            set({
                loading: false,
                error:
                    error.response?.data?.message ||
                    "Unable to fetch assistance requests",
            });
        }
    },

    updateRequestStatus: async (requestId, status) => {
        set({ error: null });

        try {
            const response = await updateAssistanceRequest(
                requestId,
                { status }
            );

            get().updateRequestFromSocket(response.request);

        } catch (error: any) {
            set({
                error:
                    error.response?.data?.message ||
                    "Unable to update assistance request",
            });

            throw error;
        }
    },

    addNewRequest: (request) => {
        set((state) => {
            const exists = state.requests.some(
                (item) => item.id === request.id
            );

            if (exists) return state;

            return {
                requests: [request, ...state.requests],
            };
        });
    },

    updateRequestFromSocket: (request) => {
        set((state) => ({
            requests: state.requests.map((item) =>
                item.id === request.id
                    ? { ...item, ...request }
                    : item
            ),
        }));
    },

    connectAssistanceListeners: () => {
        const socket = getStaffSocket();

        if (!socket) {
            console.warn("Staff socket is not initialized");
            return;
        }

        // Prevent duplicate listeners.
        socket.off("assistance:new");
        socket.off("assistance:updated");

        socket.on("assistance:new", (request: AssistanceRequest) => {
            get().addNewRequest(request);
        });

        socket.on("assistance:updated", (request: AssistanceRequest) => {
            get().updateRequestFromSocket(request);
        });
    },

    disconnectAssistanceListeners: () => {
        const socket = getStaffSocket();

        socket?.off("assistance:new");
        socket?.off("assistance:updated");
    },

    clearError: () => set({ error: null }),
}));
