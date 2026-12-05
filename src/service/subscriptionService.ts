import { API } from "../lib/api";
import type { CreateSubscriptionResponse } from "../types/subscription.types";


export const createSubscription = async (
    planId: string
): Promise<CreateSubscriptionResponse> => {
    const response = await API.post<CreateSubscriptionResponse>(
        "/create/subscription",
        { plan_id: planId }
    );

    return response.data;
};