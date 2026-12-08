
export interface MenuItem {
    id: number;
    restaurant_id: number;
    item_name: string;
    description: string | null;
    price: number;
    food_type: string;
    is_available: boolean;
    cuisine: string;
    category: string;
    image_url: string | null;
    created_at: string;
    updated_at: string;
}

export interface MenuItemRequest {
    item_name: string;
    description?: string;
    price: number;
    food_type: string;
    is_available?: boolean;
    cuisine: string;
    category: string;
    image?: File;
}

export interface MenuItemResponse {
    message: string;
    menu_item: MenuItem;
}
