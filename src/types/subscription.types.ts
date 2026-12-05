export interface CreatesubscriptionRequest {
    planId:string;
}

export interface CreateSubscriptionResponse {
    success: boolean;
    message: string;
    subscription: {
        id: string;
        owner_id: string;
        plan_id: string;
        razorpay_subscription_id: string;
        status: string;
        quantity: number;
        start_at: number | null;
        current_start: number | null;
        current_end: number | null;
        ended_at: number | null;
        short_url: string;
        created_at: string;
        updated_at: string;
    };
    checkout_url: string;
}
