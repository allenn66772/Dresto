export interface Staff{
    id:number;
    branch_id:number;
    username: string;
    status: "active" | "revoked";
    created_at: string;
    updated_at: string;
}

export interface CreateStaffRequest {
    username: string;
    password: string;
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