import { API } from "../lib/api";
import type { CreateAssistanceRequestPayload, CreateAssistanceRequestResponse, GetAssistanceRequestsResponse, UpdateAssistanceRequestPayload, UpdateAssistanceRequestResponse } from "../types/assistance.types";




export const createAssistanceRequest = async (
    sessionToken: string,
    payload: CreateAssistanceRequestPayload
): Promise<CreateAssistanceRequestResponse> => {
    const response = await API.post<CreateAssistanceRequestResponse>(
        "/service-request",
        payload,
        {
            headers: {
                Authorization: `Bearer ${sessionToken}`,
            },
        }
    );

    return response.data;
};


export const getAssistanceRequests = async (status?: string) => {
    const response = await API.get("/assistance/request", {
        params: status ? { status } : {},
    });

    return response.data;
};

export const updateAssistanceRequest = async (
    requestId: string,
    payload: UpdateAssistanceRequestPayload
): Promise<UpdateAssistanceRequestResponse> => {
    const response = await API.patch<UpdateAssistanceRequestResponse>(
        `/assistance/request/${requestId}`,
        payload
    );

    return response.data;
};