


import { API, customerAPI } from "../lib/api";
import type {
    PostComplaintPayload,
    PostComplaintResponse,
    OwnerComplaintResponse
} from "../types/ComplaintTypes";

// Customer: Submit complaint
export const postComplaintAPI = async (
    payload: PostComplaintPayload
): Promise<PostComplaintResponse> => {
    const response = await customerAPI.post<PostComplaintResponse>(
        "/complaint",
        payload
    );

    return response.data;
};

// Owner: Get branch complaints
export const getOwnerComplaintAPI = async (
    restaurantId: string
): Promise<OwnerComplaintResponse> => {
    const response = await API.get<OwnerComplaintResponse>(
        `/complaint/${restaurantId}`
    );

    return response.data;
};
