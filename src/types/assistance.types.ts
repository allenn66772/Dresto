
export type AssistanceRequestType =
    | "water"
    | "bill"
    | "condiments"
    | "assistance"
    | "other";

export type AssistanceRequestStatus =
    | "pending"
    | "acknowledged"
    | "completed" 
    | "cancelled";

export interface AssistanceRequest {
    id: string;
    table_id: string;
    session_id: string;
    request_type: AssistanceRequestType;
    details: string | null;
    status: AssistanceRequestStatus;
    created_at: string;
    updated_at?: string;
    completed_at?: string | null;
    table_no?: string;
}

export interface GetAssistanceRequestsResponse {
    success: boolean;
    count: number;
    requests: AssistanceRequest[];
}

export interface UpdateAssistanceRequestResponse {
    success: boolean;
    message: string;
    request: AssistanceRequest;
}

export interface UpdateAssistanceRequestPayload {
    status: "acknowledged" | "completed" | "cancelled";
}

export interface CreateAssistanceRequestPayload {
    request_type: AssistanceRequestType;
    details?: string;
}

export interface CreateAssistanceRequestResponse {
    success: boolean;
    message: string;
    request: AssistanceRequest;
}