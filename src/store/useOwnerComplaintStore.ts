
import { create } from "zustand";


import type {
    OwnerComplaintResponse,
    RestaurantComplaint,
    ComplaintSummary
} from "../types/ComplaintTypes";
import { getOwnerComplaintAPI } from "../service/complaintService";

interface OwnerComplaintState {
    complaints: RestaurantComplaint[];
    summary: ComplaintSummary | null;
    restaurant: OwnerComplaintResponse["restaurant"] | null;

    loading: boolean;
    error: string | null;

    getOwnerComplaints: (restaurantId: string) => Promise<void>;

    resetOwnerComplaints: () => void;
}

export const useOwnerComplaintStore = create<OwnerComplaintState>((set) => ({
    complaints: [],
    summary: null,
    restaurant: null,

    loading: false,
    error: null,

    getOwnerComplaints: async (restaurantId) => {
        try {
            set({
                loading: true,
                error: null,
                complaints: [],
                summary: null,
                restaurant: null
            });

            const response: OwnerComplaintResponse =
                await getOwnerComplaintAPI(restaurantId);

            set({
                complaints: response.complaints,
                summary: response.summary,
                restaurant: response.restaurant,
                loading: false,
                error: null
            });

        } catch (error: any) {
            set({
                loading: false,
                error:
                    error.response?.data?.message ||
                    "Failed to fetch complaints",
                complaints: [],
                summary: null,
                restaurant: null
            });
        }
    },

    resetOwnerComplaints: () => {
        set({
            complaints: [],
            summary: null,
            restaurant: null,
            loading: false,
            error: null
        });
    }
}));
