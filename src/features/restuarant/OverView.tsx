
import { useEffect, useMemo, useState } from "react";
import {
    // IndianRupee,
    // ShoppingBag,
    Star,
    // MessageSquareWarning,
    // TrendingUp,
    // TrendingDown,
    ArrowUpRight,
    Store,
    UtensilsCrossed,
    Clock,
    CheckCircle2,
    MapPin,
    Check,
    LayoutDashboard,
    LoaderCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { useRestaurantStore } from "../../store/restaurant.store";

import AddRestaurantModal from "../../hotelcomponents/AddRestaurantModal";
import { useAuthStore } from "../auth/auth.store";
import { useStaffAuthStore } from "../../store/staffAuthStore";

/* ------------------------------------------------------------------ */
/* Types and sample data                                               */
/* ------------------------------------------------------------------ */

type Range = "Today" | "This Week" | "This Month";

interface Dish {
    name: string;
    price: number;
    dailyQty: number;
}

interface Activity {
    kind: "complaint" | "review" | "resolved";
    title: string;
    meta: string;
}

interface Restaurant {
    id: string | number;
    name: string;
    city: string;
    address: string;
    open: boolean;
    note?: string;
    dailyRevenue: number;
    dailyOrders: number;
    rating: number;
    reviews: number;
    openComplaints: number;
    awaiting: number;
    growth: number;
    trend: number[];
    dishes: Dish[];
    activity: Activity[];
}

const RANGES: Range[] = ["Today", "This Week", "This Month"];

const RANGE_FACTOR: Record<Range, number> = {
    Today: 1,
    "This Week": 6.8,
    "This Month": 28.5,
};

// const COMPARE_LABEL: Record<Range, string> = {
//     Today: "vs yesterday",
//     "This Week": "vs last week",
//     "This Month": "vs last month",
// };

// const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* ------------------------------------------------------------------ */
/* Adapter: API record -> view model                                   */
/* ------------------------------------------------------------------ */

const extractList = (data: unknown): unknown[] => {
    if (Array.isArray(data)) return data;

    const inner = (
        data as { restaurants?: unknown } | null | undefined
    )?.restaurants;

    return Array.isArray(inner) ? inner : [];
};

const num = (v: unknown, fallback = 0) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : fallback;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const toRestaurant = (raw: any): Restaurant => {
    const stats = raw?.stats ?? raw?.performance ?? {};
    const dishes = raw?.topDishes ?? raw?.dishes ?? [];
    const activity = raw?.activity ?? raw?.recentActivity ?? [];
    const trend = stats.trend ?? raw?.trend;

    return {
        id: raw?.id ?? raw?._id,
        name:
            raw?.restaurant_name ??
            raw?.name ??
            raw?.restaurantName ??
            "Restaurant",
        city: raw?.city ?? raw?.branch ?? raw?.location ?? "",
        address: raw?.address ?? "",
        open:
            raw?.isOpen ??
            raw?.open ??
            (raw?.status
                ? String(raw.status).toLowerCase() === "open"
                : true),
        note: raw?.note,
        dailyRevenue: num(stats.dailyRevenue ?? raw?.dailyRevenue),
        dailyOrders: num(stats.dailyOrders ?? raw?.dailyOrders),
        rating: num(stats.rating ?? raw?.rating),
        reviews: num(
            stats.reviews ?? raw?.reviews ?? raw?.reviewCount
        ),
        openComplaints: num(
            stats.openComplaints ?? raw?.openComplaints
        ),
        awaiting: num(stats.awaiting ?? raw?.awaiting),
        growth: num(stats.growth ?? raw?.growth),
        trend:
            Array.isArray(trend) && trend.length === 7
                ? trend.map((t: unknown) => num(t))
                : [0, 0, 0, 0, 0, 0, 0],
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        dishes: (Array.isArray(dishes) ? dishes : []).map((d: any) => ({
            name: d?.name ?? "Dish",
            price: num(d?.price),
            dailyQty: num(d?.dailyQty ?? d?.qty),
        })),
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        activity: (Array.isArray(activity) ? activity : []).map((a: any) => ({
            kind: a?.kind ?? "review",
            title: a?.title ?? "",
            meta: a?.meta ?? "",
        })),
    };
};

/* ------------------------------------------------------------------ */
/* Design tokens                                                       */
/* ------------------------------------------------------------------ */

const card = "rounded-3xl border border-white/10 bg-neutral-950 p-4 sm:p-6";
const tile = "rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-5";
// const iconChip = "rounded-xl bg-white/10 p-2 text-white";
// const whiteBtn = "bg-white text-black";

const inr = (n: number) =>
    "₹" + Math.round(n).toLocaleString("en-IN");

const activityIcon = {
    complaint: { Icon: Clock, tint: "bg-rose-500/15 text-rose-400" },
    review: { Icon: Star, tint: "bg-white/10 text-white" },
    resolved: {
        Icon: CheckCircle2,
        tint: "bg-emerald-500/15 text-emerald-400",
    },
} as const;

function StateScreen({
    title,
    message,
}: {
    title: string;
    message: string;
}) {
    return (
        <div className="grid min-h-screen place-items-center bg-black p-6">
            <div className={`${card} text-center`}>
                <h2 className="text-lg font-bold text-white">{title}</h2>
                <p className="mt-1 max-w-sm text-sm text-neutral-400">
                    {message}
                </p>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Staff dashboard                                                     */
/* ------------------------------------------------------------------ */

function StaffOverview() {
    const navigate = useNavigate();

    const staff = useStaffAuthStore((state) => state.staff);

    if (!staff) {
        return (
            <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 text-white">
                <span className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

                <div className="relative flex flex-col items-center">
                    <div className="relative mb-7 flex h-20 w-20 items-center justify-center">
                        <div className="absolute inset-0 animate-ping rounded-full border border-white/10" />
                        <div className="absolute inset-1 rounded-full border-2 border-white/10" />
                        <LoaderCircle className="h-10 w-10 animate-spin text-white" strokeWidth={1.5} />
                    </div>

                    <h2 className="text-lg font-semibold tracking-tight">
                        Fetching Restaurants
                    </h2>
                    </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white">
            <div className="mx-auto max-w-7xl space-y-7 p-4 sm:p-7">

                {/* Header */}
                <header>
                    <div className="flex items-center gap-2 text-sm text-neutral-400">
                        <LayoutDashboard className="size-4" />
                        Staff Dashboard
                    </div>

                    <h1 className="mt-3 text-3xl font-extrabold">
                        Welcome, {staff.username}
                    </h1>

                    <p className="mt-2 text-sm text-neutral-400">
                        Manage your assigned restaurant branch from here.
                    </p>
                </header>

                {/* Assigned branch */}
                <section className={card}>
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <div className="grid size-14 shrink-0 place-items-center rounded-2xl bg-white text-black">
                            <Store className="size-7" />
                        </div>

                        <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                Your Assigned Branch
                            </p>

                            <h2 className="mt-1 text-xl font-bold">
                                {"restaurant_name" in staff &&
                                    typeof staff.restaurant_name === "string"
                                    ? staff.restaurant_name
                                    : "Your Restaurant"}
                            </h2>

                            <p className="mt-2 flex items-center gap-2 text-sm text-neutral-400">
                                <MapPin className="size-4 shrink-0" />
                                {"location" in staff &&
                                    typeof staff.location === "string"
                                    ? staff.location
                                    : "Location unavailable"}
                            </p>

                            <p className="mt-2 text-xs text-neutral-500">
                                Branch ID: {staff.branch_id}
                            </p>
                        </div>

                        <span className="w-fit rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1.5 text-xs font-semibold text-emerald-400">
                            Active Staff
                        </span>
                    </div>
                </section>

                {/* Management actions */}
                <section>
                    <div className="mb-4">
                        <h2 className="text-xl font-bold">
                            Restaurant Management
                        </h2>

                        <p className="mt-1 text-sm text-neutral-400">
                            Choose what you want to manage.
                        </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">

                        {/* Tables */}
                        <button
                            type="button"
                            onClick={() => navigate("/owner/tables")}
                            className="group rounded-3xl border border-white/10 bg-neutral-950 p-6 text-left transition hover:border-white/40 hover:bg-neutral-900"
                        >
                            <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-white text-black">
                                <Store className="size-5" />
                            </div>

                            <h3 className="text-lg font-bold">
                                Table Management
                            </h3>

                            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                                Manage restaurant tables, availability and
                                customer assistance requests.
                            </p>

                            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                                Manage Tables
                                <ArrowUpRight className="size-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </span>
                        </button>

                        {/* Menu */}
                        <button
                            type="button"
                            onClick={() => navigate("/owner/menu/:restaurantId")}
                            className="group rounded-3xl border border-white/10 bg-neutral-950 p-6 text-left transition hover:border-white/40 hover:bg-neutral-900"
                        >
                            <div className="mb-5 grid size-12 place-items-center rounded-2xl bg-white text-black">
                                <UtensilsCrossed className="size-5" />
                            </div>

                            <h3 className="text-lg font-bold">
                                Menu Management
                            </h3>

                            <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                                Add menu items, update prices and manage
                                item availability.
                            </p>

                            <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">
                                Manage Menu
                                <ArrowUpRight className="size-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                            </span>
                        </button>

                    </div>
                </section>

                {/* Staff information */}
                <section className={card}>
                    <h2 className="text-lg font-bold">
                        Account Information
                    </h2>

                    <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        <div>
                            <p className="text-xs text-neutral-500">
                                Staff Username
                            </p>
                            <p className="mt-1 font-medium">
                                {staff.username}
                            </p>
                        </div>

                        <div>
                            <p className="text-xs text-neutral-500">
                                Assigned Branch ID
                            </p>
                            <p className="mt-1 font-medium">
                                {staff.branch_id}
                            </p>
                        </div>
                    </div>
                </section>

            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Owner dashboard                                                     */
/* ------------------------------------------------------------------ */

function OwnerOverview() {
    const [range, setRange] = useState<Range>("Today");
    const [isAddRestaurantOpen, setIsAddRestaurantOpen] = useState(false);

    const {
        restaurants: rawRestaurants,
        selectedRestaurant,
        setSelectedRestaurant,
        fetchRestaurants,
        loading,
        error,
    } = useRestaurantStore();

    useEffect(() => {
        fetchRestaurants();
    }, [fetchRestaurants]);

    const rawList = useMemo(
        () => extractList(rawRestaurants),
        [rawRestaurants]
    );

    const restaurants = useMemo(
        () => rawList.map(toRestaurant),
        [rawList]
    );

    const selectedId = selectedRestaurant?.id ?? null;

    useEffect(() => {
        if (!selectedRestaurant && rawList.length > 0) {
            setSelectedRestaurant(
                rawList[0] as Parameters<typeof setSelectedRestaurant>[0]
            );
        }
    }, [selectedRestaurant, rawList, setSelectedRestaurant]);

    const factor = RANGE_FACTOR[range];

    const selected =
        restaurants.find(
            (r) => String(r.id) === String(selectedId)
        ) ?? restaurants[0];

    if (loading && restaurants.length === 0) {
        return (
            <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 text-white">
                <span className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

                <div className="relative flex flex-col items-center">
                    <div className="relative mb-7 flex h-20 w-20 items-center justify-center">
                        <div className="absolute inset-0 animate-ping rounded-full border border-white/10" />
                        <div className="absolute inset-1 rounded-full border-2 border-white/10" />
                        <LoaderCircle className="h-10 w-10 animate-spin text-white" strokeWidth={1.5} />
                    </div>

                    <h2 className="text-lg font-semibold tracking-tight">
                        Fetching Restaurants
                    </h2>
                    </div>
            </div>
        );
    }

    if (error && restaurants.length === 0) {
        return (
            <StateScreen
                title="Couldn't load restaurants"
                message={
                    typeof error === "string"
                        ? error
                        : "Check your connection and try again."
                }
            />
        );
    }

    if (!selected) {
        return (
            <>
                <div className="grid min-h-screen place-items-center bg-black p-6 text-white">
                    <div className="w-full max-w-md rounded-3xl border border-white/10 bg-neutral-950 p-8 text-center">
                        <div className="mx-auto mb-5 grid size-16 place-items-center rounded-2xl bg-white/10">
                            <Store className="size-8" />
                        </div>

                        <h2 className="text-xl font-bold">
                            No restaurants yet
                        </h2>

                        <p className="mt-2 text-sm text-neutral-400">
                            Add your first restaurant to start managing
                            your business with Dresto.
                        </p>

                        <button
                            type="button"
                            onClick={() => setIsAddRestaurantOpen(true)}
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
                        >
                            <Store className="size-4" />
                            Add Restaurant
                        </button>
                    </div>
                </div>

                <AddRestaurantModal
                    isOpen={isAddRestaurantOpen}
                    onClose={() => setIsAddRestaurantOpen(false)}
                />
            </>
        );
    }

    // const revenue = selected.dailyRevenue * factor;
    // const orders = Math.round(selected.dailyOrders * factor);
    // const avgOrder = orders > 0 ? revenue / orders : 0;
    // const maxQty = Math.max(
    //     1,
    //     ...selected.dishes.map((d) => d.dailyQty)
    // );
    // const growthUp = selected.growth >= 0;

    const pillBase =
        "rounded-full border px-4 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white sm:text-sm";

    const openBadge = (open: boolean, dark = false) =>
        open
            ? dark
                ? "bg-emerald-600/15 text-emerald-700"
                : "bg-emerald-500/15 text-emerald-400"
            : dark
                ? "bg-black/10 text-neutral-600"
                : "bg-white/10 text-neutral-300";

    return (
        <div className="min-h-screen bg-black text-white">
            <div className="mx-auto max-w-7xl space-y-5 p-4 sm:p-7">

                {/* Header */}
                <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-3xl font-extrabold">
                            Restaurant Overview
                        </h1>

                        <p className="mt-1 text-sm text-neutral-400">
                            Pick an outlet to see its orders, ratings and
                            customer feedback.
                        </p>
                    </div>

                    <div className="flex gap-2 overflow-x-auto" role="group" aria-label="Date range">
                        {RANGES.map((r) => (
                            <button
                                key={r}
                                type="button"
                                onClick={() => setRange(r)}
                                aria-pressed={range === r}
                                className={`${pillBase} shrink-0 ${range === r
                                        ? "border-white bg-white text-black"
                                        : "border-white/10 bg-white/5 text-neutral-300 hover:bg-white/10"
                                    }`}
                            >
                                {r}
                            </button>
                        ))}

                        <button
                            type="button"
                            onClick={() => setIsAddRestaurantOpen(true)}
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-200"
                        >
                            <Store className="size-4" />
                            Add Restaurant
                        </button>
                    </div>
                </header>

                {/* Restaurant picker */}
                <section className={card} aria-labelledby="restaurants-heading">
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <div>
                            <h2 id="restaurants-heading" className="text-lg font-semibold">
                                Your Restaurants
                            </h2>

                            <p className="text-xs text-neutral-400">
                                Select a restaurant to view its performance
                            </p>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold">
                            <Store className="size-3.5" />
                            {restaurants.filter((r) => r.open).length} of{" "}
                            {restaurants.length} open
                        </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {restaurants.map((r) => {
                            const isSelected =
                                String(r.id) === String(selected.id);

                            return (
                                <button
                                    key={r.id}
                                    type="button"
                                    onClick={() => {
                                        const raw = rawList.find(
                                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                            (x: any) =>
                                                String(x?.id ?? x?._id) ===
                                                String(r.id)
                                        );

                                        if (raw) {
                                            setSelectedRestaurant(
                                                raw as Parameters<
                                                    typeof setSelectedRestaurant
                                                >[0]
                                            );
                                        }
                                    }}
                                    aria-pressed={isSelected}
                                    className={`relative rounded-2xl border p-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${isSelected
                                            ? "border-white bg-white text-black"
                                            : "border-white/10 bg-white/5 hover:border-white/40"
                                        }`}
                                >
                                    {isSelected && (
                                        <span className="absolute right-3 top-3 grid size-5 place-items-center rounded-full bg-black text-white">
                                            <Check className="size-3" strokeWidth={3} />
                                        </span>
                                    )}

                                    <div className="flex items-center gap-2.5 pr-6">
                                        <span
                                            className={`grid size-9 shrink-0 place-items-center rounded-xl ${isSelected
                                                    ? "bg-black text-white"
                                                    : "bg-white/10"
                                                }`}
                                        >
                                            <Store className="size-4" />
                                        </span>

                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold">
                                                {r.name}
                                            </p>

                                            <p
                                                className={`flex items-center gap-1 truncate text-xs ${isSelected
                                                        ? "text-neutral-600"
                                                        : "text-neutral-400"
                                                    }`}
                                            >
                                                <MapPin className="size-3 shrink-0" />
                                                {r.city}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-end justify-between">
                                        <div>
                                            <p className="text-lg font-bold">
                                                {inr(r.dailyRevenue * factor)}
                                            </p>

                                            <p
                                                className={`text-xs ${isSelected
                                                        ? "text-neutral-600"
                                                        : "text-neutral-400"
                                                    }`}
                                            >
                                                {Math.round(
                                                    r.dailyOrders * factor
                                                ).toLocaleString("en-IN")}{" "}
                                                orders
                                            </p>
                                        </div>

                                        <span className="inline-flex items-center gap-1 text-xs font-semibold">
                                            <Star className="size-3.5 fill-current" />
                                            {r.rating.toFixed(1)}
                                        </span>
                                    </div>

                                    <span
                                        className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${openBadge(
                                            r.open,
                                            isSelected
                                        )}`}
                                    >
                                        <span className="size-1.5 rounded-full bg-current" />
                                        {r.open ? "Open now" : "Closed"}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* Selected restaurant performance */}
                <section
                    className={`${card} space-y-5`}
                    aria-live="polite"
                    aria-labelledby="performance-heading"
                >
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <div>
                            <h2 id="performance-heading" className="text-xl font-bold">
                                {selected.name} — {selected.city}
                            </h2>

                            <p className="mt-0.5 flex items-center gap-1 text-xs text-neutral-400">
                                <MapPin className="size-3" />
                                {selected.address} · {range}
                            </p>
                        </div>

                        <span
                            className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${openBadge(
                                selected.open
                            )}`}
                        >
                            <span className="size-1.5 rounded-full bg-current" />
                            {selected.open ? "Open now" : "Closed"}
                        </span>
                    </div>

                    {selected.note && (
                        <div className="rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-xs text-neutral-200">
                            {selected.note}
                        </div>
                    )}

                    {/* KPI grid */}
                    {/* <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
                        <div className={tile}>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs text-neutral-400 sm:text-sm">
                                    Total Revenue
                                </span>
                                <span className={iconChip}>
                                    <IndianRupee className="size-4" />
                                </span>
                            </div>

                            <p className="mt-3 text-xl font-bold sm:text-2xl">
                                {inr(revenue)}
                            </p>

                            <p
                                className={`mt-1.5 inline-flex items-center gap-1 text-xs font-medium ${
                                    growthUp ? "text-emerald-400" : "text-rose-400"
                                }`}
                            >
                                {growthUp ? (
                                    <TrendingUp className="size-3.5" />
                                ) : (
                                    <TrendingDown className="size-3.5" />
                                )}
                                {growthUp ? "+" : ""}
                                {selected.growth}% {COMPARE_LABEL[range]}
                            </p>
                        </div>

                        <div className={tile}>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs text-neutral-400 sm:text-sm">
                                    Orders Completed
                                </span>
                                <span className={iconChip}>
                                    <ShoppingBag className="size-4" />
                                </span>
                            </div>

                            <p className="mt-3 text-xl font-bold sm:text-2xl">
                                {orders.toLocaleString("en-IN")}
                            </p>

                            <p className="mt-1.5 inline-flex items-center gap-1 text-xs text-neutral-400">
                                <ArrowUpRight className="size-3.5" />
                                Avg. order {inr(avgOrder)}
                            </p>
                        </div>

                        <div className={tile}>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs text-neutral-400 sm:text-sm">
                                    Average Rating
                                </span>
                                <span className={iconChip}>
                                    <Star className="size-4 fill-white" />
                                </span>
                            </div>

                            <p className="mt-3 text-xl font-bold sm:text-2xl">
                                {selected.rating.toFixed(1)} / 5.0
                            </p>

                            <p className="mt-1.5 text-xs text-neutral-400">
                                Based on{" "}
                                {Math.round(
                                    selected.reviews *
                                        (range === "Today" ? 1 : factor / 2.5)
                                )}{" "}
                                reviews
                            </p>
                        </div>

                        <div className={tile}>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-xs text-neutral-400 sm:text-sm">
                                    Open Complaints
                                </span>
                                <span className={iconChip}>
                                    <MessageSquareWarning className="size-4" />
                                </span>
                            </div>

                            <p className="mt-3 text-xl font-bold sm:text-2xl">
                                {String(selected.openComplaints).padStart(2, "0")}
                            </p>

                            <p
                                className={`mt-1.5 text-xs font-medium ${
                                    selected.awaiting > 0
                                        ? "text-rose-400"
                                        : "text-emerald-400"
                                }`}
                            >
                                {selected.awaiting > 0
                                    ? `${selected.awaiting} awaiting response`
                                    : "Nothing awaiting response"}
                            </p>
                        </div>
                    </div> */}

                    {/* Trend and top dishes */}
                    {/* <div className="grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
                            <div className={tile}>
                                <div className="mb-4">
                                    <h3 className="font-semibold">
                                        Revenue Trend
                                    </h3>
                                    <p className="text-xs text-neutral-400">
                                        Daily revenue, last 7 days
                                    </p>
                                </div>

                                <div className="flex h-40 items-end gap-2 sm:gap-3">
                                    {selected.trend.map((h, i) => (
                                        <div
                                            key={DAYS[i]}
                                            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                                        >
                                            <div
                                                className={`w-full rounded-t-lg ${
                                                    i === selected.trend.length - 1
                                                        ? "bg-white"
                                                        : "bg-white/25"
                                                }`}
                                                style={{ height: `${h}%` }}
                                                title={inr(
                                                    (selected.dailyRevenue * h) / 100
                                                )}
                                            />
                                            <span className="text-[11px] text-neutral-400">
                                                {DAYS[i]}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className={tile}>
                                <div className="mb-4 flex items-center justify-between">
                                    <div>
                                        <h3 className="font-semibold">
                                            Top Selling Dishes
                                        </h3>
                                        <p className="text-xs text-neutral-400">
                                            Most ordered · {range}
                                        </p>
                                    </div>

                                    <UtensilsCrossed className="size-4 text-neutral-300" />
                                </div>

                                <ul className="space-y-3.5">
                                    {selected.dishes.map((d, i) => {
                                        const qty = Math.round(d.dailyQty * factor);

                                        return (
                                            <li key={d.name}>
                                                <div className="flex items-center justify-between gap-3">
                                                    <div className="flex min-w-0 items-center gap-3">
                                                        <span
                                                            className={`grid size-7 shrink-0 place-items-center rounded-lg text-xs font-bold ${whiteBtn}`}
                                                        >
                                                            {i + 1}
                                                        </span>

                                                        <div className="min-w-0">
                                                            <p className="truncate text-sm font-semibold">
                                                                {d.name}
                                                            </p>

                                                            <p className="text-xs text-neutral-400">
                                                                {qty.toLocaleString("en-IN")}{" "}
                                                                orders · {inr(d.price)}
                                                            </p>
                                                        </div>
                                                    </div>

                                                    <span className="shrink-0 text-sm font-bold">
                                                        {inr(qty * d.price)}
                                                    </span>
                                                </div>

                                                <div className="ml-10 mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                                                    <div
                                                        className="h-full rounded-full bg-white"
                                                        style={{
                                                            width: `${
                                                                (d.dailyQty / maxQty) * 100
                                                            }%`,
                                                        }}
                                                    />
                                                </div>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>
                        </div> */}

                    {/* Recent activity */}
                    <div className={tile}>
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="font-semibold">
                                Recent Activity
                            </h3>

                            <span className="text-xs text-neutral-400">
                                {selected.city}
                            </span>
                        </div>

                        <div className="grid gap-3 md:grid-cols-3">
                            {selected.activity.map((a, index) => {
                                const { Icon, tint } = activityIcon[a.kind];

                                return (
                                    <div
                                        key={`${a.title}-${index}`}
                                        className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black p-3.5"
                                    >
                                        <span
                                            className={`mt-0.5 rounded-lg p-2 ${tint}`}
                                        >
                                            <Icon className="size-4" />
                                        </span>

                                        <div>
                                            <p className="text-sm font-semibold">
                                                {a.title}
                                            </p>

                                            <p className="mt-0.5 text-xs text-neutral-400">
                                                {a.meta}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </div>

            <AddRestaurantModal
                isOpen={isAddRestaurantOpen}
                onClose={() => setIsAddRestaurantOpen(false)}
            />
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* Main Overview                                                       */
/* ------------------------------------------------------------------ */

export default function OverView() {
    const user = useAuthStore((state) => state.user);
    const staff = useStaffAuthStore((state) => state.staff);

    if (staff) {
        return <StaffOverview />;
    }

    if (user?.role === "owner") {
        return <OwnerOverview />;
    }

    return (
        <StateScreen
            title="Authentication required"
            message="Please log in to access your dashboard."
        />
    );
}
