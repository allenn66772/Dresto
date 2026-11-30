import { API } from "../lib/api"

export const createSubscription = async (planId: string) => {
    const response = await API.post("/create/subscription", { plan_id: planId });
    return response.data
}
