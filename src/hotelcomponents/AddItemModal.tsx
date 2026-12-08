
import { useEffect, useState, type SubmitEvent,  } from "react";
import { useParams } from "react-router-dom";
import { useMenuStore } from "../store/menuStore";
import type { MenuItem, MenuItemRequest } from "../types/menu.types";

const orange =
    "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30";

const field =
    "mt-1 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 py-2.5 text-sm text-white outline-none focus:border-orange-500";

const choice =
    "block rounded-xl border border-white/10 bg-white/5 py-2.5 text-center text-sm peer-focus-visible:ring-2 peer-focus-visible:ring-white";

const toggle =
    "h-5 w-9 rounded-full bg-neutral-700 p-0.5 after:block after:size-4 after:rounded-full after:bg-white after:transition peer-checked:bg-orange-500 peer-checked:after:translate-x-4";

interface AddItemModalProps {
    onClose: () => void;
    editItem?: MenuItem | null;
}

export default function AddItemModal({
    onClose,
    editItem = null,
}: AddItemModalProps) {
    const { restaurantId } = useParams();

    const additem = useMenuStore((state) => state.additem);
    const updateitem = useMenuStore((state) => state.updateItem);
    const loading = useMenuStore((state) => state.loading);

    const isEditMode = Boolean(editItem);

    const [itemName, setItemName] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("starter");
    const [cuisine, setCuisine] = useState("");
    const [foodType, setFoodType] = useState("Veg");
    const [isAvailable, setIsAvailable] = useState(true);
    const [image, setImage] = useState<File | undefined>();
    const [error, setError] = useState("");

    // Prefill form when editing an existing item
    useEffect(() => {
        if (editItem) {
            setItemName(editItem.item_name);
            setDescription(editItem.description || "");
            setPrice(String(editItem.price));
            setCategory(editItem.category);
            setCuisine(editItem.cuisine);
            setFoodType(editItem.food_type);
            setIsAvailable(editItem.is_available);
            setImage(undefined);
        }
    }, [editItem]);

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");

        if (!restaurantId) {
            setError("Restaurant ID is missing");
            return;
        }

        const menuData: MenuItemRequest = {
            item_name: itemName.trim(),
            description: description.trim(),
            price: Number(price),
            category,
            cuisine: cuisine.trim(),
            food_type: foodType,
            is_available: isAvailable,
            image,
        };

        try {
            if (editItem) {
                await updateitem(
                    restaurantId,
                    String(editItem.id),
                    menuData
                );
            } else {
                await additem(restaurantId, menuData);
            }

            onClose();
        } catch (err) {
            const apiError = err as {
                response?: {
                    data?: {
                        message?: string;
                    };
                };
            };

            setError(
                apiError.response?.data?.message ||
                    `Failed to ${isEditMode ? "update" : "add"} menu item. Please try again.`
            );
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm sm:items-center sm:p-4">
            <form
                role="dialog"
                aria-modal="true"
                aria-labelledby="add-item-title"
                onSubmit={handleSubmit}
                className="max-h-[90vh] w-full space-y-4 overflow-y-auto rounded-t-3xl border border-white/10 bg-neutral-900 p-5 sm:max-w-lg sm:rounded-3xl sm:p-6"
            >
                {/* Header */}
                <div className="flex items-center justify-between">
                    <h2 id="add-item-title" className="text-xl font-bold">
                        {isEditMode ? "Update Menu Item" : "Add Menu Item"}
                    </h2>

                    <button
                        type="button"
                        aria-label="Close"
                        onClick={onClose}
                        className="size-9 rounded-full bg-white/10 text-xl"
                    >
                        ×
                    </button>
                </div>

                {/* Image Upload */}
                <label className="grid h-32 cursor-pointer place-items-center rounded-2xl border-2 border-dashed border-white/15 text-sm text-neutral-400 hover:border-orange-500">
                    {image
                        ? image.name
                        : isEditMode
                          ? "📷 Choose a new photo (optional)"
                          : "📷 Upload dish photo"}

                    <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) =>
                            setImage(e.target.files?.[0])
                        }
                    />
                </label>

                {/* Dish Name */}
                <label className="block text-sm text-neutral-300">
                    Dish name
                    <input
                        type="text"
                        required
                        value={itemName}
                        onChange={(e) => setItemName(e.target.value)}
                        placeholder="e.g. Chicken Biryani"
                        className={field}
                    />
                </label>

                {/* Description */}
                <label className="block text-sm text-neutral-300">
                    Description
                    <textarea
                        rows={4}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Short description of the dish"
                        className={field}
                    />
                </label>

                {/* Price and Category */}
                <div className="grid grid-cols-2 gap-3">
                    <label className="text-sm text-neutral-300">
                        Price (₹)
                        <input
                            type="number"
                            min="0.01"
                            step="0.01"
                            required
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            placeholder="250"
                            className={field}
                        />
                    </label>

                    <label className="text-sm text-neutral-300">
                        Category
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className={field}
                        >
                            <option value="starter">Starters</option>
                            <option value="main-course">Main Course</option>
                            <option value="biriyani">Biriyani</option>
                            <option value="beverage">Beverages</option>
                            <option value="dessert">Desserts</option>
                        </select>
                    </label>
                </div>

                {/* Cuisine */}
                <label className="block text-sm text-neutral-300">
                    Cuisine
                    <input
                        type="text"
                        required
                        value={cuisine}
                        onChange={(e) => setCuisine(e.target.value)}
                        placeholder="e.g. Kerala cuisine"
                        className={field}
                    />
                </label>

                {/* Food Type */}
                <div className="grid grid-cols-2 gap-3">
                    <label className="cursor-pointer">
                        <input
                            type="radio"
                            name="foodType"
                            value="Veg"
                            checked={foodType === "Veg"}
                            onChange={(e) => setFoodType(e.target.value)}
                            className="peer sr-only"
                        />
                        <span
                            className={`${choice} peer-checked:border-emerald-500 peer-checked:bg-emerald-500/20`}
                        >
                            🟢 Veg
                        </span>
                    </label>

                    <label className="cursor-pointer">
                        <input
                            type="radio"
                            name="foodType"
                            value="Non-veg"
                            checked={foodType === "Non-veg"}
                            onChange={(e) => setFoodType(e.target.value)}
                            className="peer sr-only"
                        />
                        <span
                            className={`${choice} peer-checked:border-red-500 peer-checked:bg-red-500/20`}
                        >
                            🔴 Non-veg
                        </span>
                    </label>
                </div>

                {/* Availability */}
                <label className="flex cursor-pointer items-center justify-between text-sm">
                    Available now
                    <input
                        type="checkbox"
                        checked={isAvailable}
                        onChange={(e) => setIsAvailable(e.target.checked)}
                        className="peer sr-only"
                    />
                    <span className={toggle} />
                </label>

                {/* Error */}
                {error && (
                    <p className="rounded-xl bg-red-500/10 p-3 text-sm text-red-400">
                        {error}
                    </p>
                )}

                {/* Buttons */}
                <div className="flex gap-3 pt-2">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="flex-1 rounded-2xl border border-white/10 bg-white/5 py-3 font-semibold disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className={`flex-1 rounded-2xl py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${orange}`}
                    >
                        {loading
                            ? isEditMode
                                ? "Updating..."
                                : "Adding..."
                            : isEditMode
                              ? "Update Item"
                              : "Add Item"}
                    </button>
                </div>
            </form>
        </div>
    );
}
