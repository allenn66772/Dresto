
import { create } from "zustand";
import type { CreateSubscriptionResponse } from "../types/subscription.types";
import { createSubscription } from "../service/subscriptionService";


interface SubscriptionState {
    loading: boolean;
    error: string | null;
    subscribe: (planId: string) => Promise<CreateSubscriptionResponse>;
}

export const useSubscriptionStore = create<SubscriptionState>((set) => ({
    loading: false,
    error: null,

    subscribe: async (planId) => {
        try {
            set({ loading: true, error: null });

            const data = await createSubscription(planId);

            return data;
        } catch (error: any) {
            set({
                error:
                    error.response?.data?.message ||
                    "Subscription creation failed"
            });

            throw error;
        } finally {
            set({ loading: false });
        }
    }
}));
