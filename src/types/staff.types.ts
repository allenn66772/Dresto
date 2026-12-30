export interface Staff {
    id: string;
    branch_id: string;
    username: string;
    role: "manager" | "waiter";
    status: "active" | "revoked";
    restaurant_name?: string;
    location?: string;
    created_at?: string;
    updated_at?: string;
}

export interface CreateStaffRequest {
    username: string;
    password: string;
    role?: "manager" | "waiter";
}

export interface CreateStaffResponse {
    success: boolean;
    message: string;
    staff: Staff;
}

export interface GetStaffResponse {
    success: boolean;
    count: number;
    staff: Staff[];
}

export interface StaffLoginRequest {
    username: string;
    password: string;
}

export interface StaffLoginResponse {
    success: boolean;
    message: string;
    token: string;
    staff: Staff;
}