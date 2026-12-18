
import { useEffect, useState } from "react";
import {
  MapPin,
  UtensilsCrossed,
  Phone,
  Mail,
  Search,
  Plus,
} from "lucide-react";
import { useParams } from "react-router-dom";

import { useMenuStore } from "../store/menuStore";
import { useRestaurantStore } from "../store/restaurant.store";
import { useStaffAuthStore } from "../store/staffAuthStore";

import AddItemModal from "./AddItemModal";
import type { MenuItem } from "../types/menu.types";

const categories = ["All", "Starters", "Mains", "Breads", "Desserts"];

export default function Menu() {
  const { restaurantId } = useParams();

  // Menu store
  const menuItems = useMenuStore((state) => state.menuItems);
  const fetchMenuItems = useMenuStore((state) => state.fetchMenuItems);
  const deleteMenuitem = useMenuStore((state) => state.deleteMenuitem);

  // Staff authentication store
  const staff = useStaffAuthStore((state) => state.staff);

  // Owner restaurant store
  const selectedRestaurant = useRestaurantStore(
    (state) => state.selectedRestaurant
  );

  // Determine current user
  const isStaff = Boolean(staff);

  // Staff always uses their assigned branch.
  // Owner uses the branch from the URL, falling back to selected restaurant.
  const activeBranchId = isStaff
    ? String(staff?.branch_id ?? "")
    : String(restaurantId ?? selectedRestaurant?.id ?? "");

  // Restaurant details based on authenticated user
  const restaurantName = isStaff
    ? staff?.restaurant_name
    : selectedRestaurant?.restaurant_name;

  const restaurantLocation = isStaff
    ? staff?.location
    : selectedRestaurant?.location;

  const restaurantBranchId = isStaff
    ? staff?.branch_id
    : selectedRestaurant?.id;

  const restaurantCuisine = isStaff
    ? null
    : selectedRestaurant?.cuisine;

  const restaurantPhone = isStaff
    ? null
    : selectedRestaurant?.phone;

  const restaurantEmail = isStaff
    ? null
    : selectedRestaurant?.email;

  const restaurantFssai = isStaff
    ? null
    : selectedRestaurant?.fssai_reg_no;

  const restaurantImage = isStaff
    ? null
    : selectedRestaurant?.image_url;

  const restaurantActive = isStaff
    ? staff?.status === "active"
    : selectedRestaurant?.is_active;

  // Component states
  const [activeCat, setActiveCat] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [vegOnly, setVegOnly] = useState(false);

  // Image URL helper
  const getImageUrl = (imageUrl?: string | null): string | null => {
    if (!imageUrl) return null;

    if (/^https?:\/\//i.test(imageUrl)) {
      return imageUrl;
    }

    const backendUrl = import.meta.env.VITE_SERVER_URL;

    return `${backendUrl.replace(/\/$/, "")}/${imageUrl.replace(/^\//, "")}`;
  };

  // Fetch menu items for the correct branch
  useEffect(() => {
    if (!activeBranchId) return;

    fetchMenuItems(activeBranchId);
  }, [activeBranchId, fetchMenuItems]);

  // Filter menu items
  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCat === "All" || item.category === activeCat;

    const matchesVeg =
      !vegOnly || item.food_type.toLowerCase() === "veg";

    return matchesCategory && matchesVeg;
  });

  // Statistics
  const availableItems = menuItems.filter(
    (item) => item.is_available
  ).length;

  const vegItems = menuItems.filter(
    (item) => item.food_type.toLowerCase() === "veg"
  ).length;

  const nonvegItems = menuItems.filter(
    (item) => item.food_type.toLowerCase() === "non-veg"
  ).length;

  // Delete menu item
  const handleDelete = async (itemId: string) => {
    if (!activeBranchId) {
      alert("Branch information is missing");
      return;
    }

    const confirmed = window.confirm(
      "Are you sure you want to delete this menu item?"
    );

    if (!confirmed) return;

    try {
      await deleteMenuitem(activeBranchId, itemId);
      alert("Item removed successfully");
    } catch (error) {
      console.error("Delete menu item failed:", error);
      alert("Failed to delete item");
    }
  };

  /* ---------------- Monochrome styles ---------------- */

  const card = "rounded-2xl border border-white/15 bg-zinc-900 p-4";

  const focusRing =
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black";

  const primaryBtn =
    `rounded-xl bg-green-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-black ${focusRing}`;

  const pill =
    `shrink-0 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${focusRing}`;

  const pillOn = "border-white bg-white text-black";

  const pillOff =
    "border-white/20 text-neutral-400 hover:bg-white/10 hover:text-white";

  
   

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="mx-auto max-w-6xl space-y-5 p-4 sm:p-7">

        {/* Restaurant Details */}

        {restaurantName && (
          <section className="overflow-hidden rounded-2xl border border-white/15 bg-zinc-900">
            <div className="flex flex-col sm:flex-row">

              {/* Restaurant Image - available from owner restaurant data */}

              <div className="h-44 w-full shrink-0 overflow-hidden bg-neutral-900 sm:h-auto sm:w-64">
                {getImageUrl(restaurantImage) ? (
                  <img
                    src={getImageUrl(restaurantImage)!}
                    alt={restaurantName || "Restaurant"}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      console.error(
                        "Restaurant image failed:",
                        e.currentTarget.src
                      );
                    }}
                  />
                ) : (
                  <div className="flex h-full min-h-40 items-center justify-center text-neutral-600">
                    <UtensilsCrossed className="h-12 w-12" />
                  </div>
                )}
              </div>

              {/* Restaurant Information */}

              <div className="flex flex-1 flex-col justify-center gap-3 p-5">

                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-bold">
                    {restaurantName}
                  </h2>

                  <span
                    className={`rounded-full border px-3 py-0.5 text-xs font-semibold ${
                      restaurantActive
                        ? "border-white bg-white text-black"
                        : "border-white/30 text-neutral-400"
                    }`}
                  >
                    {restaurantActive ? "Active" : "Inactive"}
                  </span>
                </div>

                <p className="text-sm text-neutral-500">
                  Branch ID: {restaurantBranchId}
                </p>

                <div className="grid gap-2.5 text-sm text-neutral-300 sm:grid-cols-2">

                  {restaurantLocation && (
                    <p className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-neutral-500" />
                      {restaurantLocation}
                    </p>
                  )}

                  {restaurantCuisine && (
                    <p className="flex items-center gap-2">
                      <UtensilsCrossed className="h-4 w-4 shrink-0 text-neutral-500" />
                      {restaurantCuisine}
                    </p>
                  )}

                  {restaurantPhone && (
                    <p className="flex items-center gap-2">
                      <Phone className="h-4 w-4 shrink-0 text-neutral-500" />
                      {restaurantPhone}
                    </p>
                  )}

                  {restaurantEmail && (
                    <p className="flex items-center gap-2">
                      <Mail className="h-4 w-4 shrink-0 text-neutral-500" />
                      {restaurantEmail}
                    </p>
                  )}

                </div>

                {restaurantFssai && (
                  <p className="text-xs text-neutral-500">
                    FSSAI: {restaurantFssai}
                  </p>
                )}

              </div>
            </div>
          </section>
        )}

        {/* Header */}

        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight">
              Your menu
            </h1>

            <p className="text-sm text-neutral-400">
              Manage the dishes your customers see
            </p>
          </div>

          <button
            onClick={() => {
              setEditingItem(null);
              setShowModal(true);
            }}
            type="button"
            disabled={!activeBranchId}
            className={`flex w-full items-center  justify-center gap-2 sm:w-auto ${primaryBtn}`}
          >
            <Plus className="h-4 w-4" />
            Add item
          </button>
        </header>

        {/* Statistics */}

        <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {[
            { label: "Total items", value: menuItems.length },
            { label: "Available", value: availableItems },
            { label: "Veg", value: vegItems },
            { label: "Non-veg", value: nonvegItems },
          ].map((stat) => (
            <div key={stat.label} className={card}>
              <p className="text-sm text-neutral-400">
                {stat.label}
              </p>

              <p className="text-3xl font-bold">
                {stat.value}
              </p>
            </div>
          ))}
        </section>

        {/* Search */}

        <div className="relative">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />

          <input
            type="search"
            aria-label="Search your menu"
            placeholder="Search your dishes"
            className="w-full rounded-xl border border-white/20 bg-black py-3 pl-11 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-white focus:outline-none"
          />
        </div>

        {/* Categories and Veg Filter */}

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCat(cat)}
              aria-pressed={activeCat === cat}
              className={`${pill} ${
                activeCat === cat ? pillOn : pillOff
              }`}
            >
              {cat}
            </button>
          ))}

          <label className="ml-auto flex shrink-0 cursor-pointer items-center gap-2 pl-3 text-sm text-neutral-300">
            <input
              type="checkbox"
              checked={vegOnly}
              onChange={(e) => setVegOnly(e.target.checked)}
              className="size-4 accent-white"
            />
            Veg only
          </label>
        </div>

        {/* Menu Items */}

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => {
              const isVeg =
                item.food_type.toLowerCase() === "veg";

              return (
                <li key={item.id} className={card}>

                  <div className="flex gap-3 sm:flex-col ">

                    {getImageUrl(item.image_url) ? (
                      <img
                        src={getImageUrl(item.image_url)!}
                        alt={item.item_name}
                        loading="lazy"
                        className="size-24 shrink-0 rounded-xl object-cover  sm:h-40 sm:w-full"
                        onError={(e) => {
                          console.error(
                            "Menu item image failed:",
                            e.currentTarget.src
                          );
                        }}
                      />
                    ) : (
                      <div className="grid size-24 shrink-0 place-items-center rounded-xl bg-neutral-900 text-neutral-600 sm:h-40 sm:w-full">
                        <UtensilsCrossed className="h-8 w-8" />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold">
                        {item.item_name}
                      </h3>

                      <p className="mt-1 flex items-center gap-2 text-xs text-neutral-400">
                        {item.category}

                        <span className="flex items-center gap-1.5 text-neutral-300">
                          <span
                            aria-hidden
                            className={`inline-block size-2.5 rounded-full  ${
                              isVeg ? "bg-green-700" : "bg-yellow-400"
                            }`}
                          />

                          {item.food_type}
                        </span>
                      </p>

                      <p className="mt-2 text-lg font-bold">
                        ₹{Number(item.price).toFixed(2)}
                      </p>

                      {item.description && (
                        <p className="mt-1 text-xs text-neutral-400">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Item Actions */}

                  <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-3">
                    <span
                      className={`rounded-full  px-2.5 py-0.5 text-xs font-medium ${
                        item.is_available
                          ? " bg-green-700 text-white"
                          : "bg-red-700 text-neutral-400"
                      }`}
                    >
                      {item.is_available
                        ? "Available"
                        : "Unavailable"}
                    </span>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setEditingItem(item);
                          setShowModal(true);
                        }}
                        type="button"
                        className={`rounded-lg bg-green-700 border border-white/20 px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:bg-white hover:text-black ${focusRing}`}
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleDelete(String(item.id))
                        }
                        type="button"
                        className= {`rounded-lg bg-red-700 border border-white/20 px-3 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:bg-white hover:text-black ${focusRing}`}
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                </li>
              );
            })
          ) : (
            <li className="col-span-full py-12 text-center text-neutral-400">
              No menu items found.
            </li>
          )}
        </ul>
      </div>

      {/* Add / Edit Modal */}

      {showModal && (
        <AddItemModal
          editItem={editingItem}
          onClose={() => {
            setShowModal(false);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
}
