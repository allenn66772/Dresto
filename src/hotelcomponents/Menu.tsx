import { useEffect, useState } from "react";
import { useMenuStore } from "../store/menuStore";
import { useParams } from "react-router-dom";
import { useRestaurantStore } from "../features/restuarant/restaurant.store";
import AddItemModal from "./AddItemModal";
import type { MenuItem } from "../types/menu.types";


export default function Menu() {
  const { restaurantId } = useParams();
  const menuItems = useMenuStore((state) => state.menuItems)
  const fetchMenuItems = useMenuStore((state) => state.fetchMenuItems);
  const deleteMenuitem =useMenuStore((state)=>state.deleteMenuitem);
  const [activeCat, setActiveCat] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [vegOnly, setVegOnly] = useState(false);
  // const [showAdd, setShowAdd] = useState(false);
  const selectedRestaurant = useRestaurantStore(
    (state) => state.selectedRestaurant
  );

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory =
      activeCat === "All" || item.category === activeCat;

    const matchesVeg =
      !vegOnly || item.food_type.toLowerCase() === "veg";

    return matchesCategory && matchesVeg;
  });
  const availableItems = menuItems.filter((item) =>
    item.is_available).length;

  const vegItems = menuItems.filter((item) =>
    item.food_type.toLowerCase() == "veg").length;
  const nonvegItems = menuItems.filter((item) =>
    item.food_type.toLowerCase() === "non-veg").length;

  const handleDelete=async(itemId:string)=>{
    const confirm=window.confirm("Are you sure you want to delete this menu item")
    if(!confirm) return
    try{
      await deleteMenuitem(restaurantId!,itemId)
      alert("Item removed Successfully")
    }catch(error){
      console.error("Delete menu item failed:",error)
      alert("Failed to delete item")
    }
  }
  

  useEffect(() => {
    if (restaurantId) {
      fetchMenuItems(restaurantId);
    }
  }, [restaurantId, fetchMenuItems]);

  const orange = "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30";
  const card = "rounded-3xl border border-white/10 bg-white/5 p-3.5";
  const pill = "shrink-0 rounded-full border px-4 py-2 text-sm font-medium";
  const pillOn = "border-orange-500 bg-orange-500 text-white";
  const pillOff = "border-white/10 bg-white/5 text-neutral-300";
  const action = "rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium hover:bg-white/10";
  const toggle = "h-5 w-9 rounded-full bg-neutral-700 p-0.5 after:block after:size-4 after:rounded-full after:bg-white after:transition peer-checked:bg-orange-500 peer-checked:after:translate-x-4";

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <div className="mx-auto max-w-6xl space-y-5 p-4 sm:p-7">

        {/* Selected Restaurant Details */}
        {selectedRestaurant && (
          <section className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-lg">
            <div className="flex flex-col sm:flex-row">

              {/* Restaurant Image */}
              <div className="h-44 w-full shrink-0 bg-neutral-800 sm:h-auto sm:w-64">
                {selectedRestaurant.image_url ? (
                  <img
                    src={selectedRestaurant.image_url}
                    alt={selectedRestaurant.restaurant_name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-40 items-center justify-center text-5xl text-neutral-600">
                    🍽️
                  </div>
                )}
              </div>

              {/* Restaurant Information */}
              <div className="flex flex-1 flex-col justify-center gap-3 p-5">

                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="text-2xl font-bold">
                    {selectedRestaurant.restaurant_name}
                  </h2>

                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${selectedRestaurant.is_active
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-red-500/10 text-red-400"
                    }`}>
                    {selectedRestaurant.is_active ? "Active" : "Inactive"}
                  </span>
                </div>

                <p className="text-sm text-neutral-400">
                  Branch ID: {selectedRestaurant.id}
                </p>

                <div className="grid gap-3 text-sm text-neutral-300 sm:grid-cols-2">
                  <p>📍 {selectedRestaurant.location}</p>
                  <p>🍴 {selectedRestaurant.cuisine}</p>
                  <p>📞 {selectedRestaurant.phone}</p>
                  <p>✉️ {selectedRestaurant.email}</p>
                </div>

                {selectedRestaurant.fssai_reg_no && (
                  <p className="text-xs text-neutral-500">
                    FSSAI: {selectedRestaurant.fssai_reg_no}
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        <header className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-extrabold">Your Menu</h1>
            <p className="text-sm text-neutral-400">Manage the dishes your customers see</p>
          </div>
          <button onClick={() => {
            setEditingItem(null);
            setShowModal(true);
          }} type="button" className={`w-full rounded-2xl px-5 py-3 font-semibold sm:w-auto ${orange}`}>+ Add Item</button>
        </header>

        <section className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <div className={card}>
            <p className="text-sm text-neutral-400">Total items</p>
            <p className="text-3xl font-bold">{menuItems.length}</p>
          </div>
          <div className={card}>
            <p className="text-sm text-neutral-400">Available</p>
            <p className="text-3xl font-bold">{availableItems}</p>
          </div>
          <div className={card}>
            <p className="text-sm text-neutral-400">Veg</p>
            <p className="text-3xl font-bold">{vegItems}</p>
          </div>
          <div className={card}>
            <p className="text-sm text-neutral-400">Non-veg</p>
            <p className="text-3xl font-bold">{nonvegItems}</p>
          </div>
        </section>

        <input type="search" aria-label="Search your menu" placeholder="🔍  Search your dishes" className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none focus:border-orange-500" />

        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button type="button" onClick={() => setActiveCat("All")} aria-pressed={activeCat === "All"} className={`${pill} ${activeCat === "All" ? pillOn : pillOff}`}>All</button>
          <button type="button" onClick={() => setActiveCat("Starters")} aria-pressed={activeCat === "Starters"} className={`${pill} ${activeCat === "Starters" ? pillOn : pillOff}`}>Starters</button>
          <button type="button" onClick={() => setActiveCat("Mains")} aria-pressed={activeCat === "Mains"} className={`${pill} ${activeCat === "Mains" ? pillOn : pillOff}`}>Mains</button>
          <button type="button" onClick={() => setActiveCat("Breads")} aria-pressed={activeCat === "Breads"} className={`${pill} ${activeCat === "Breads" ? pillOn : pillOff}`}>Breads</button>
          <button type="button" onClick={() => setActiveCat("Desserts")} aria-pressed={activeCat === "Desserts"} className={`${pill} ${activeCat === "Desserts" ? pillOn : pillOff}`}>Desserts</button>
          <label className="ml-auto flex shrink-0 cursor-pointer items-center gap-2 pl-3 text-sm text-neutral-300">
            <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="size-4 accent-orange-500" />
            Veg only
          </label>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <li key={item.id} className={card}>
                <div className="flex gap-3 sm:flex-col">
                  {item.image_url ? (
                    <img
                      src={item.image_url}
                      alt={item.item_name}
                      loading="lazy"
                      className="size-24 shrink-0 rounded-2xl object-cover sm:h-40 sm:w-full"
                    />
                  ) : (
                    <div className="grid size-24 shrink-0 place-items-center rounded-2xl bg-orange-500/10 text-4xl sm:h-40 sm:w-full">
                      🍽️
                    </div>
                  )}

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">
                      {item.item_name}
                    </h3>

                    <p className="mt-1 text-xs text-neutral-400">
                      {item.category}

                      <span className={`ml-2 ${item.food_type.toLowerCase() === "veg"
                        ? "text-emerald-400"
                        : "text-red-400"
                        }`}>
                        ● {item.food_type}
                      </span>
                    </p>

                    <p className="mt-2 text-lg font-bold text-orange-400">
                      ₹{Number(item.price).toFixed(2)}
                    </p>

                    {item.description && (
                      <p className="mt-1 text-xs text-neutral-400">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3">
                  <span className={`text-xs font-medium ${item.is_available
                    ? "text-emerald-400"
                    : "text-red-400"
                    }`}>
                    {item.is_available ? "Available" : "Unavailable"}
                  </span>

                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setEditingItem(item);
                        setShowModal(true);
                      }}
                      type="button"
                      className={action}
                    >
                      Edit
                    </button>

                    <button
                    onClick={()=> handleDelete(String(item.id))}
                      type="button"
                      className={`${action} text-red-400`}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </li>
            ))
          ) : (
            <li className="col-span-full py-12 text-center text-neutral-400">
              No menu items found.
            </li>
          )}
        </ul>
      </div>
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