export interface RestaurantTable {
    id: number;
    branch_id: number;
    created_by_staff_id: number | null;
    table_no: string;
    occupancy: number;
    is_available: boolean;
    has_active_qr: boolean;
    created_at: string;
    updated_at: string;
}

export interface TableRequest {
    table_no: string;
    occupancy: number;
    is_available?: boolean;
}   