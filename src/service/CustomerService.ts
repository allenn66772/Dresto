import { customerAPI } from "../lib/api"
import type { QRValidationResponse } from "../types/qr.types"

export interface CustomerMenuItem {
    id: string;
    restaurant_id: string;
    item_name: string;
    description: string | null;
    price: string | number;
    food_type: "Veg" | "non-veg" | "vegan" | "egg";
    is_available: boolean;
    cuisine: string;
    category: string;
    image_url: string | null;
}

export interface CustomerMenuResponse {
    success: boolean;
    message: string;
    restaurant: {
        id: string;
        name: string;
        location: string;
    };
    menu: CustomerMenuItem[];
}


export const validateQrAPI=async(token:string):Promise<QRValidationResponse>=>{
    const response=await customerAPI.post("/qr/validate",{token})
    return response.data
}

export const getUserMenuAPI = async (
    restaurantId: string,
    sessionToken: string
): Promise<CustomerMenuResponse> => {

    const response = await customerAPI.get<CustomerMenuResponse>(
        `/restaurant/menu/${restaurantId}`,
        {
            headers: {
                Authorization: `Bearer ${sessionToken}`,
            },
        }
    );

    return response.data;
};