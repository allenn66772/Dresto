
import { create } from "zustand";
import type { OwnerReviewResponse, RestaurantReview, ReviewSummary } from "../types/review.types";
import { getOwnerReviewAPI } from "../service/reviewService";



interface OwnerReviewState {
    reviews: RestaurantReview[];
    summary: ReviewSummary | null;
    restaurant: OwnerReviewResponse["restaurant"] | null;

    loading: boolean;
    error: string | null;

    getOwnerReviews: (restaurantId: string) => Promise<void>;
    resetOwnerReviews: () => void;
}

export const useOwnerReviewStore = create<OwnerReviewState>(
    (set) => ({
        reviews: [],
        summary: null,
        restaurant: null,

        loading: false,
        error: null,

        getOwnerReviews: async (restaurantId) => {
            try {
                set({
                    loading: true,
                    error: null
                });

                const response: OwnerReviewResponse =
                    await getOwnerReviewAPI(restaurantId);

                set({
                    reviews: response.reviews,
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
                        "Failed to fetch restaurant reviews"
                });
            }
        },

        resetOwnerReviews: () => {
            set({
                reviews: [],
                summary: null,
                restaurant: null,
                loading: false,
                error: null
            });
        }
    })
);
