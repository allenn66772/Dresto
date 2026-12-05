export interface Plan {
    id: string;
    name: string;
    description: string;
    amount: number;
    currency: string;
    billing_cycle: "monthly" | "yearly";
    is_active: boolean;
    created_at: string;
}