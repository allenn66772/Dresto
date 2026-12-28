
import { create } from "zustand";



import type {
    PostComplaintPayload,
    RestaurantComplaint
} from "../types/ComplaintTypes";
import { postComplaintAPI } from "../service/complaintService";

interface ComplaintState {
    loading: boolean;
    error: string | null;
    success: boolean;
    submittedComplaint: RestaurantComplaint | null;

    submitComplaint: (
        payload: PostComplaintPayload
    ) => Promise<boolean>;

    resetComplaintState: () => void;
}

export const useComplaintStore = create<ComplaintState>((set) => ({
    loading: false,
    error: null,
    success: false,
    submittedComplaint: null,

    submitComplaint: async (payload) => {
        try {
            set({
                loading: true,
                error: null,
                success: false
            });

            const response = await postComplaintAPI(payload);

            set({
                loading: false,
                success: true,
                submittedComplaint: response.complaint,
                error: null
            });

            return true;

        } catch (error: any) {
            set({
                loading: false,
                success: false,
                error:
                    error.response?.data?.message ||
                    "Failed to submit complaint",
                submittedComplaint: null
            });

            return false;
        }
    },

    resetComplaintState: () => {
        set({
            loading: false,
            error: null,
            success: false,
            submittedComplaint: null
        });
    }
}));
