
export interface RazorpayResponse {
    razorpay_payment_id: string;
    razorpay_subscription_id: string;
    razorpay_signature: string;
}

export interface RazorpayOptions {
    key: string;
    subscription_id: string;
    name: string;
    description: string;

    handler: (response: RazorpayResponse) => void;

    theme?: {
        color: string;
    };

    modal?: {
        ondismiss?: () => void;
    };
}

export interface RazorpayInstance {
    open: () => void;

    on: (
        event: string,
        callback: (response: unknown) => void
    ) => void;
}

declare global {
    interface Window {
        Razorpay: new (
            options: RazorpayOptions
        ) => RazorpayInstance;
    }
}

export {};
