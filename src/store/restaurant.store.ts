import { create } from "zustand";
import type { Restaurant } from "../types/restaurant.types";
import { addRestaurents, getRestaurents, type CreateRestaurantInput } from "../features/restuarant/restaurant.api";


const SELECTED_KEY = "selectedRestaurantId";

interface RestaurantState {
    restaurants: Restaurant[];
    selectedRestaurant: Restaurant | null;
    loading: boolean;
    error: string | null;

    fetchRestaurants: () => Promise<void>;
    addRestaurant: (payload: CreateRestaurantInput) => Promise<Restaurant>;
    setSelectedRestaurant: (restaurant: Restaurant | null) => void;
    clearRestaurants: () => void;
}

// The API returns { count, restaurants: [...] }, but accept a bare array too
const extractRestaurants = (response: unknown): Restaurant[] => {
    if (Array.isArray(response)) return response as Restaurant[];
    const inner = (response as { restaurants?: unknown } | null | undefined)
        ?.restaurants;
    return Array.isArray(inner) ? (inner as Restaurant[]) : [];
};

const saveSelectedId = (restaurant: Restaurant | null) => {
    try {
        if (restaurant) {
            localStorage.setItem(SELECTED_KEY, String(restaurant.id));
        } else {
            localStorage.removeItem(SELECTED_KEY);
        }
    } catch {
        // localStorage can be unavailable (private mode, blocked storage)
    }
};

const readSavedId = (): string | null => {
    try {
        return localStorage.getItem(SELECTED_KEY);
    } catch {
        return null;
    }
};

export const useRestaurantStore = create<RestaurantState>((set) => ({
    restaurants: [],
    selectedRestaurant: null,
    loading: false,
    error: null,

    fetchRestaurants: async () => {
        set({ loading: true, error: null });

        try {
            const response: unknown = await getRestaurents();
            const data = extractRestaurants(response);
            console.log("fetched", data.length, "saved id:", readSavedId(), "selected:", data[0]);

            // Restore the previous selection, otherwise default to the first restaurant
            const savedId = readSavedId();
            const previousRestaurant = data.find(
                (restaurant) => String(restaurant.id) === savedId
            );
            const selectedRestaurant = previousRestaurant ?? data[0] ?? null;

            set({ restaurants: data, selectedRestaurant, loading: false });
            saveSelectedId(selectedRestaurant);
        } catch (error) {
            set({
                loading: false,
                error:
                    error instanceof Error ? error.message : "Something went wrong",
            });
        }
    },

    addRestaurant: async (input) => {
    set({ loading: true, error: null });

    try {
        const created = await addRestaurents(input);

        set((state) => {
            const shouldSelect = !state.selectedRestaurant;

            if (shouldSelect) {
                saveSelectedId(created);
            }

            return {
                restaurants: [...state.restaurants, created],
                selectedRestaurant: shouldSelect
                    ? created
                    : state.selectedRestaurant,
                loading: false,
            };
        });

        return created;
    } catch (error: any) {
        const message =
            error?.response?.data?.message ||
            (error instanceof Error
                ? error.message
                : "Failed to add restaurant");

        set({ loading: false, error: message });
        throw error;
    }
},

    setSelectedRestaurant: (restaurant) => {
        set({ selectedRestaurant: restaurant });
        saveSelectedId(restaurant);
    },

    clearRestaurants: () => {
        set({
            restaurants: [],
            selectedRestaurant: null,
            error: null,
        });
        saveSelectedId(null);
    },
}));