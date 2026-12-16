import { API } from "../lib/api";
import type { GetAssistanceRequestsResponse, UpdateAssistanceRequestPayload, UpdateAssistanceRequestResponse } from "../types/assistance.types";

export const getAssistanceRequests = async (
    status?: string
): Promise<GetAssistanceRequestsResponse> => {
    const response = await API.get<GetAssistanceRequestsResponse>(
        "/assistance-requests",
        {
            params: status ? { status } : {},
        }
    );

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