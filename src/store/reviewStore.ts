
import { create } from "zustand";
import type { PostReviewPayload, PostReviewResponse } from "../types/review.types";
import { postReviewAPI } from "../service/reviewService";



interface ReviewState {
    loading: boolean;
    error: string | null;
    success: boolean;

    submitReview: (
        payload: PostReviewPayload
    ) => Promise<boolean>;

    resetReviewState: () => void;
}

export const useReviewStore = create<ReviewState>((set) => ({
    loading: false,
    error: null,
    success: false,

    submitReview: async (payload) => {
        try {
            set({
                loading: true,
                error: null,
                success: false
            });

            const response: PostReviewResponse =
                await postReviewAPI(payload);

            set({
                loading: false,
                success: true,
                error: null
            });

            return response.success;

        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Failed to submit review. Please try again.";

            set({
                loading: false,
                error: message,
                success: false
            });

            return false;
        }
    },

    resetReviewState: () => {
        set({
            loading: false,
            error: null,
            success: false
        });
    }
}));
