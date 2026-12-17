import { API, setAccessToken } from "../lib/api";
import type { StaffLoginRequest, StaffLoginResponse } from "../types/staff.types";

export const loginStaff = async (
    payload: StaffLoginRequest
): Promise<StaffLoginResponse> => {
    const response = await API.post<StaffLoginResponse>(
        "/staff/login",
        payload
    );
    setAccessToken(response.data.token);

    return response.data;
};