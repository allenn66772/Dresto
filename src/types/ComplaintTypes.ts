
export type ComplaintType =
    | "food_quality"
    | "service"
    | "cleanliness"
    | "billing"
    | "staff_behavior"
    | "ambience"
    | "other";

export type ComplaintStatus =
    | "pending"
    | "acknowledged"
    | "investigating"
    | "resolved"
    | "rejected";

// Customer submits complaint
export interface PostComplaintPayload {
    customerName?: string;
    complaintType: ComplaintType;
    subject: string;
    description: string;
}

// Individual complaint
export interface RestaurantComplaint {
    id: number;
    branch_id: number;
    customer_session_id: number | null;
    customer_name: string | null;
    complaint_type: ComplaintType;
    subject: string;
    description: string;
    status: ComplaintStatus;
    resolution_note: string | null;
    handled_by_staff_id: number | null;
    handled_by_staff: string | null;
    created_at: string;
    updated_at: string;
    resolved_at: string | null;
}

// Owner complaint summary
export interface ComplaintSummary {
    total_complaints: number;
    pending: number;
    acknowledged: number;
    investigating: number;
    resolved: number;
    rejected: number;
}

// Customer post complaint response
export interface PostComplaintResponse {
    success: boolean;
    message: string;
    complaint: RestaurantComplaint;
}

// Owner get complaints response
export interface OwnerComplaintResponse {
    success: boolean;
    restaurant: {
        id: number;
        restaurant_name: string;
    };
    summary: ComplaintSummary;
    complaints: RestaurantComplaint[];
}
