
import { useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import {
    MapPin,
    Search,
    UtensilsCrossed,
    AlertCircle,
    RefreshCw,
    SlidersHorizontal,
    ChevronDown,
    X,
} from "lucide-react";

import { useCustomerSessionStore } from "../store/customerSessionStore";
import { getUserMenuAPI, type CustomerMenuItem } from "../service/CustomerService";

type FoodFilter = "all" | "veg" | "non-veg";

const focusRing =
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black";

// Food indicator
function FoodDot({ type }: { type: FoodFilter }) {
    return (
        <span
            aria-label={type === "veg" ? "Veg" : "Non-veg"}
            className={`inline-block size-3 shrink-0 rounded-full border border-white ${
                type === "veg" ? "bg-white" : "bg-transparent"
            }`}
        />
    );
}

// Category formatting
function formatCategory(category: string) {
    return category.replace(/-/g, " ");
}

// Food type mapping
function getFoodFilter(
    type: CustomerMenuItem["food_type"]
): FoodFilter {
    return type === "Veg" || type === "vegan"
        ? "veg"
        : "non-veg";
}

// Menu card
function MenuCard({ item }: { item: CustomerMenuItem }) {
    const foodType = getFoodFilter(item.food_type);

    return (
        <li
            className={`flex gap-3 rounded-2xl border border-white/15 bg-black p-3 ${
                !item.is_available ? "opacity-60" : ""
            }`}
        >
            {/* Image */}
            <div className="relative grid size-24 shrink-0 place-items-center overflow-hidden rounded-xl bg-neutral-900 text-neutral-600 sm:size-28">
                {item.image_url ? (
                    <img
                        src={item.image_url}
                        alt={item.item_name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <UtensilsCrossed className="h-8 w-8" />
                )}
            </div>

            {/* Details */}
            <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-center gap-2">
                    <FoodDot type={foodType} />

                    <span className="truncate text-[11px] uppercase tracking-wide text-neutral-500">
                        {formatCategory(item.category)}
                    </span>
                </div>

                <h3 className="mt-1 truncate text-[15px] font-semibold leading-tight">
                    {item.item_name}
                </h3>

                <p className="mt-0.5 line-clamp-2 text-xs text-neutral-400">
                    {item.description || "No description available."}
                </p>

                <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <p className="text-base font-bold">
                        ₹{Number(item.price).toFixed(2)}
                    </p>

                    {!item.is_available && (
                        <span className="rounded-lg border border-white/20 px-2 py-1 text-[10px] font-semibold uppercase text-neutral-400">
                            Unavailable
                        </span>
                    )}
                </div>
            </div>
        </li>
    );
}

export default function UserMenuView() {
    const { token } = useParams<{ token: string }>();

    // Customer session store
    const validateQR = useCustomerSessionStore(
        (state) => state.validateQR
    );

    const sessionToken = useCustomerSessionStore(
        (state) => state.sessionToken
    );

    const sessionLoading = useCustomerSessionStore(
        (state) => state.loading
    );

    const sessionError = useCustomerSessionStore(
        (state) => state.error
    );

    const restaurant = useCustomerSessionStore(
        (state) => state.restaurant
    );

    const table = useCustomerSessionStore(
        (state) => state.table
    );

    // Component state
    const [qrValidated, setQrValidated] = useState(false);

    const [menu, setMenu] = useState<CustomerMenuItem[]>([]);
    const [menuLoading, setMenuLoading] = useState(false);
    const [menuError, setMenuError] = useState<string | null>(null);

    const [filter, setFilter] = useState<FoodFilter>("all");
    const [sortAsc, setSortAsc] = useState(true);
    const [search, setSearch] = useState("");

    const [showFilterDropdown, setShowFilterDropdown] = useState(false);

    const lastValidatedToken = useRef<string | null>(null);

    // STEP 1: Validate QR
    useEffect(() => {
        if (!token) return;

        setQrValidated(false);
        setMenu([]);
        setMenuError(null);

        if (lastValidatedToken.current === token) return;

        lastValidatedToken.current = token;

        validateQR(token)
            .then(() => {
                setQrValidated(true);
            })
            .catch(() => {
                lastValidatedToken.current = null;
            });

    }, [token, validateQR]);

    // STEP 2: Fetch restaurant menu
    useEffect(() => {
        if (
            !qrValidated ||
            !sessionToken ||
            !restaurant?.branchId
        ) {
            return;
        }

        const controller = new AbortController();

        const fetchMenu = async () => {
            setMenuLoading(true);
            setMenuError(null);

            try {
                const response = await getUserMenuAPI(
                    String(restaurant.branchId),
                    sessionToken
                );

                if (!response.success) {
                    throw new Error(
                        response.message || "Unable to fetch menu"
                    );
                }

                if (!controller.signal.aborted) {
                    setMenu(response.menu || []);
                }

            } catch (error: unknown) {
                if (controller.signal.aborted) return;

                const message =
                    error instanceof Error
                        ? error.message
                        : "Unable to load restaurant menu";

                setMenuError(message);

            } finally {
                if (!controller.signal.aborted) {
                    setMenuLoading(false);
                }
            }
        };

        fetchMenu();

        return () => controller.abort();

    }, [qrValidated, sessionToken, restaurant?.branchId]);

    // STEP 3: Search, filter and sort
    const filteredMenu = useMemo(() => {
        let result = [...menu];

        // Food filter
        if (filter !== "all") {
            result = result.filter(
                (item) => getFoodFilter(item.food_type) === filter
            );
        }

        // Search
        if (search.trim()) {
            const query = search.toLowerCase();

            result = result.filter(
                (item) =>
                    item.item_name.toLowerCase().includes(query) ||
                    (item.description || "").toLowerCase().includes(query) ||
                    item.category.toLowerCase().includes(query) ||
                    item.cuisine.toLowerCase().includes(query)
            );
        }

        // Price sorting
        result.sort((a, b) => {
            const difference = Number(a.price) - Number(b.price);
            return sortAsc ? difference : -difference;
        });

        return result;

    }, [menu, filter, search, sortAsc]);

    // Retry QR validation
    const handleQRRetry = async () => {
        if (!token) return;

        lastValidatedToken.current = null;
        setQrValidated(false);

        try {
            lastValidatedToken.current = token;
            await validateQR(token);
            setQrValidated(true);
        } catch {
            lastValidatedToken.current = null;
        }
    };

    // Retry menu fetching
    const handleMenuRetry = async () => {
        if (!sessionToken || !restaurant?.branchId) return;

        setMenuLoading(true);
        setMenuError(null);

        try {
            const response = await getUserMenuAPI(
                String(restaurant.branchId),
                sessionToken
            );

            if (!response.success) {
                throw new Error(response.message);
            }

            setMenu(response.menu || []);

        } catch (error: unknown) {
            setMenuError(
                error instanceof Error
                    ? error.message
                    : "Unable to load menu"
            );
        } finally {
            setMenuLoading(false);
        }
    };

    // Missing QR token
    if (!token) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-black p-6 text-white">
                <div className="text-center">
                    <AlertCircle className="mx-auto mb-3 h-10 w-10 text-neutral-400" />
                    <h1 className="text-xl font-bold">QR code missing</h1>
                    <p className="mt-2 text-sm text-neutral-400">
                        Please scan the restaurant table QR code.
                    </p>
                </div>
            </div>
        );
    }

    // QR validation loading
    if (sessionLoading || (!qrValidated && !sessionError)) {
        return (
            <div className="flex min-h-screen flex-col items-center justify-center bg-black text-white">
                <div className="mb-4 h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                <p className="text-sm text-neutral-300">
                    Connecting to restaurant...
                </p>
            </div>
        );
    }

    // QR validation error
    if (sessionError) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-black p-6 text-white">
                <div className="max-w-sm text-center">
                    <AlertCircle className="mx-auto mb-3 h-10 w-10 text-neutral-400" />

                    <h1 className="text-xl font-bold">
                        Unable to access menu
                    </h1>

                    <p className="mt-2 text-sm text-neutral-400">
                        {sessionError}
                    </p>

                    <button
                        type="button"
                        onClick={handleQRRetry}
                        className={`mt-5 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-black ${focusRing}`}
                    >
                        <RefreshCw className="h-4 w-4" />
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white">

            {/* Restaurant header */}
            <div className="sticky top-0 z-30 border-b border-white/15 bg-black">
                <div className="mx-auto max-w-3xl px-4 pb-3 pt-4">

                    {/* Restaurant details */}
                    <div className="flex items-center gap-3">
                        <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-white text-black">
                            <UtensilsCrossed className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <h1 className="truncate text-lg font-bold leading-tight">
                                {restaurant?.name || "Restaurant"}
                            </h1>

                            <p className="flex items-center gap-1 truncate text-xs text-neutral-400">
                                <MapPin className="h-3 w-3 shrink-0" />
                                {restaurant?.location || "Location unavailable"}
                            </p>

                            <p className="mt-1 text-xs text-neutral-500">
                                Table {table?.tableNo || "-"}
                            </p>
                        </div>
                    </div>

                    {/* Search */}
                    <div className="relative mt-3">
                        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />

                        <input
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            aria-label="Search the menu"
                            placeholder="Search dishes"
                            className="w-full rounded-xl border border-white/20 bg-black py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-white focus:outline-none"
                        />
                    </div>

                    {/* Filter and sort dropdown */}
                    <div className="relative mt-3">

                        <button
                            type="button"
                            onClick={() =>
                                setShowFilterDropdown((prev) => !prev)
                            }
                            aria-expanded={showFilterDropdown}
                            className={`flex w-full items-center justify-between rounded-xl border border-white/20 bg-neutral-950 px-4 py-3 text-sm font-medium transition hover:bg-neutral-900 ${focusRing}`}
                        >
                            <span className="flex items-center gap-2">
                                <SlidersHorizontal className="h-4 w-4" />
                                Filter & Sort
                            </span>

                            <span className="flex items-center gap-2 text-xs text-neutral-400">
                                {filter !== "all" ? "Filtered" : "All dishes"}

                                <ChevronDown
                                    className={`h-4 w-4 transition-transform ${
                                        showFilterDropdown ? "rotate-180" : ""
                                    }`}
                                />
                            </span>
                        </button>

                        {showFilterDropdown && (
                            <div className="absolute left-0 right-0 z-40 mt-2 rounded-xl border border-white/15 bg-neutral-950 p-4 shadow-2xl">

                                {/* Dropdown heading */}
                                <div className="mb-4 flex items-center justify-between">
                                    <h3 className="text-sm font-semibold">
                                        Filter & Sort
                                    </h3>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowFilterDropdown(false)
                                        }
                                        aria-label="Close filters"
                                        className="rounded-lg p-1 text-neutral-400 hover:bg-white/10 hover:text-white"
                                    >
                                        <X className="h-4 w-4" />
                                    </button>
                                </div>

                                {/* Food type */}
                                <div>
                                    <label
                                        htmlFor="food-filter"
                                        className="mb-2 block text-xs font-semibold uppercase tracking-wide text-neutral-400"
                                    >
                                        Food Type
                                    </label>

                                    <select
                                        id="food-filter"
                                        value={filter}
                                        onChange={(e) =>
                                            setFilter(
                                                e.target.value as FoodFilter
                                            )
                                        }
                                        className="w-full rounded-lg border border-white/15 bg-black px-3 py-3 text-sm text-white outline-none focus:border-white"
                                    >
                                        <option value="all">All</option>
                                        <option value="veg">Veg</option>
                                        <option value="non-veg">Non-veg</option>
                                    </select>
                                </div>

                                {/* Price sorting */}
                                <div className="mt-4">
                                    <label
                                        htmlFor="price-sort"
                                        className="mb-2 block text-xs font-semibold uppercase tracking-wide text-neutral-400"
                                    >
                                        Sort By
                                    </label>

                                    <select
                                        id="price-sort"
                                        value={sortAsc ? "asc" : "desc"}
                                        onChange={(e) =>
                                            setSortAsc(
                                                e.target.value === "asc"
                                            )
                                        }
                                        className="w-full rounded-lg border border-white/15 bg-black px-3 py-3 text-sm text-white outline-none focus:border-white"
                                    >
                                        <option value="asc">
                                            Price: Low to High
                                        </option>
                                        <option value="desc">
                                            Price: High to Low
                                        </option>
                                    </select>
                                </div>

                                {/* Reset and apply */}
                                <div className="mt-5 flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFilter("all");
                                            setSortAsc(true);
                                            setSearch("");
                                        }}
                                        className="flex-1 rounded-lg border border-white/20 py-2.5 text-sm font-medium text-white hover:bg-white/10"
                                    >
                                        Reset
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowFilterDropdown(false)
                                        }
                                        className="flex-1 rounded-lg bg-white py-2.5 text-sm font-semibold text-black hover:bg-neutral-200"
                                    >
                                        Apply
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Menu section */}
            <main className="mx-auto max-w-3xl px-4 pb-10 pt-4">

                {/* Menu count */}
                <div className="mb-3 flex items-center justify-between">
                    <p className="text-xs font-medium uppercase tracking-wide text-neutral-500">
                        {filteredMenu.length} items
                    </p>

                    <p className="text-xs text-neutral-500">
                        {menu.length} total dishes
                    </p>
                </div>

                {/* Loading */}
                {menuLoading && (
                    <div className="flex flex-col items-center py-16 text-neutral-400">
                        <div className="mb-3 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                        <p className="text-sm">Loading menu...</p>
                    </div>
                )}

                {/* Menu error */}
                {!menuLoading && menuError && (
                    <div className="rounded-2xl border border-white/15 p-6 text-center">
                        <AlertCircle className="mx-auto mb-3 h-8 w-8 text-neutral-400" />

                        <p className="font-semibold">
                            Unable to load menu
                        </p>

                        <p className="mt-2 text-sm text-neutral-400">
                            {menuError}
                        </p>

                        <button
                            type="button"
                            onClick={handleMenuRetry}
                            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-black"
                        >
                            <RefreshCw className="h-4 w-4" />
                            Retry
                        </button>
                    </div>
                )}

                {/* Menu items */}
                {!menuLoading &&
                    !menuError &&
                    filteredMenu.length > 0 && (
                        <ul className="grid gap-3 sm:grid-cols-2">
                            {filteredMenu.map((item) => (
                                <MenuCard key={item.id} item={item} />
                            ))}
                        </ul>
                    )}

                {/* Empty menu */}
                {!menuLoading &&
                    !menuError &&
                    filteredMenu.length === 0 && (
                        <div className="py-16 text-center">
                            <UtensilsCrossed className="mx-auto mb-3 h-9 w-9 text-neutral-600" />

                            <h2 className="font-semibold">
                                No dishes found
                            </h2>

                            <p className="mt-2 text-sm text-neutral-500">
                                {menu.length === 0
                                    ? "This restaurant has not added any menu items yet."
                                    : "Try changing your search or filters."}
                            </p>
                        </div>
                    )}
            </main>
        </div>
    );
}
