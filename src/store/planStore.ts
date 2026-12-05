import { create } from "zustand";
import type { Plan } from "../types/plan.types";
import { getAllplans } from "../service/planService";

interface planStore {
    plans: Plan[];
    loading: boolean;
    error: string | null;

    fetchPlans: () => Promise<void>;
}

export const usePlanStore = create<planStore>((set) => ({
    plans: [],
    loading: false,
    error: null,

    fetchPlans: async () => {
        try {
            set({ loading: true, error: null });
            const response = await getAllplans()
            set({
                plans: response.plans,
                loading: false
            });
        } catch (error) {
            set({
                loading: false,
                error: "Failed to fetch plans"
            })
            console.error(error)
        }
    }
}))