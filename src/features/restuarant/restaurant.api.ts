import { API } from "../../lib/api";
import { type Restaurant, type RestaurantResponse, type SingleRestaurentInterface } from "./restaurant.types";

export interface CreateRestaurantInput {
    restaurant_name: string;
    location: string;
    email: string;
    cuisine: string | string[];
    phone: string;
    fssai_reg_no: string;
    gstin: string;
    image: File;
}

interface AddRestaurantResponse {
    message: string;
    restaurant: Restaurant;
}

export const getRestaurents = async (): Promise<Restaurant[]> => {
    const response = await API.get<RestaurantResponse>(
        "/owners/restuarents"
    )
    console.log(response.data)
    return response.data.data
}

export const addRestaurents = async (
    input: CreateRestaurantInput
): Promise<Restaurant> => {
    const formData = new FormData();
    formData.append("restaurant_name", input.restaurant_name.trim());
    formData.append("location", input.location.trim());
    formData.append("email", input.email.trim());
    formData.append(
        "cuisine",
        Array.isArray(input.cuisine) ? input.cuisine.join(",") : input.cuisine.trim()
    );
    formData.append("phone", input.phone.trim());
    formData.append("fssai_reg_no", input.fssai_reg_no.trim());
    formData.append("gstin", input.gstin.trim().toUpperCase());
    formData.append("image", input.image); // Match your Multer field name (e.g., upload.single("image"))

    const response = await API.post<AddRestaurantResponse>(
        "/add/restaurents",
        formData,
        {
            withCredentials: true, // Needed if auth uses cookies; or pass Authorization header via axios instance
            // headers: {
            //     "Content-Type": "multipart/form-data",
            // },
        }
    );

    return response.data.restaurant;
};