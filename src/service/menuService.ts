import { API } from "../lib/api";
import type { MenuItemRequest } from "../types/menu.types";



export const addMenuItem = async (
    restaurantId: string,
    menuData: MenuItemRequest
) => {
    const formData = new FormData();

    formData.append("item_name", menuData.item_name);
    formData.append("description", menuData.description || "");
    formData.append("price", String(menuData.price));
    formData.append("food_type", menuData.food_type);
    formData.append("is_available", String(menuData.is_available ?? true));
    formData.append("cuisine", menuData.cuisine);
    formData.append("category", menuData.category);

    if (menuData.image) {
        formData.append("image", menuData.image);
    }

    const response = await API.post(
        `/restaurants/${restaurantId}/add-menu`,
        formData
    );

    return response.data;
};

export const getAddedMenuItems =async(restaurantId:string)=>{
    const response=await API.get(`/restaurants/${restaurantId}/menu`)
    return response.data
}

export const updatedMenuItem=async(restaurantId:string,menuData:MenuItemRequest,itemId:string)=>{
    const formData= new FormData();
    formData.append("item_name",menuData.item_name);
    formData.append("description", menuData.description || "");
    formData.append("price", String(menuData.price));
    formData.append("food_type", menuData.food_type);
    formData.append("is_available", String(menuData.is_available ?? true));
    formData.append("cuisine", menuData.cuisine);
    formData.append("category", menuData.category);

    if(menuData.image){
        formData.append("image",menuData.image)
    }
    const response=await API.patch(`/restaurents/${restaurantId}/menu/${itemId}`,formData)
    return response.data



}

export const deleteMenuItem=async(restaurantId:string,itemId:string)=>{
    const response=await API.delete(`/restaurants/${restaurantId}/menu/${itemId}/delete`)
    return response.data
    
}