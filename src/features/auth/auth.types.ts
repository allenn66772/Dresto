
export type AuthType = "customer" | "owner" | "admin";

export type AuthStatus =
    | "idle"
    | "loading"
    | "authenticated"
    | "unauthenticated";

export interface LoginPayload {
    email: string;
    password: string;
}

export interface CustomerRegisterPayload {
    name: string;
    email: string;
    password: string;
    phone?: string;
}


export interface OwnerRegisterPayload {
    name: string;
    email: string;
    password: string;
    confirm_password: string;
    phone: string;
    business_name: string;
    location?: string;
    city?: string;
    state?: string;
    pincode?: string;
}

export interface VerifyOwnerOTPPayload {
    email: string;
    otp: string;
}

export interface OwnerRegisterResponse {
    success: boolean;
    message: string;
    email: string;
}

export interface VerifyOwnerOTPResponse {
    success: boolean;
    message: string;
    owner: {
        id: string;
        name: string;
        email: string;
        phone: string;
        business_name: string;
    };
}

export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string | null;
    role: "user";
}

export interface HotelOwner {
    id: string;
    owner_name: string;
    email: string;
    phone: string;
    hotel_name: string;
    role?: "owner";
}

export interface Admin {
    id: string;
    name: string;
    email: string;
    role: "admin";
}

export interface LoginResponse<T> {
    message: string;
    token: string;
    user?: T;
    owner?: T;
    admin?: T;
}

export interface CustomerRegisterResponse {
    message: string;
    user: Customer;
}

export interface OwnerRegisterResponse {
    message: string;
    owner: {
        id: string;
        owner_name: string;
        email: string;
        phone: string;
        hotel_name: string;
        is_approved: boolean;
        created_at: string;
    };
}

export interface ApiErrorResponse {
    message: string;
    code?: string;
}

export interface ForgotPasswordPayload {
    email: string;
}

export interface ResetPasswordPayload {
    newPassword: string;
}

export interface PasswordRecoveryResponse {
    success: boolean;
    message: string;
}

export interface GoogleOwnerAuthPayload {
    credential: string;
    phone?: string;
    business_name?: string;
    location?: string;
    city?: string;
    state?: string;
    pincode?: string;
}

export interface GoogleOwnerAuthResponse {
    success: boolean;
    message: string;
    token?: string;
    owner?: HotelOwner;
    isNewUser?: boolean;
    needs_registration?: boolean;
    googleUser?: {
        name: string;
        email: string;
    };
}