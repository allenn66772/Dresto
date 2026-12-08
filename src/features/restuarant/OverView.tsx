import { useEffect, useMemo, useState } from "react";
import {
    IndianRupee,
    ShoppingBag,
    Star,
    MessageSquareWarning,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    Store,
    UtensilsCrossed,
    Clock,
    CheckCircle2,
    MapPin,
    Check,
} from "lucide-react";
import { useRestaurantStore } from "./restaurant.store";

/* ------------------------------------------------------------------ */
/*  Types & sample data (replace with your API / store data)           */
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
    growth: number; // % vs previous period
    trend: number[]; // 7 relative bar heights (0-100), Mon..Sun
    dishes: Dish[];
    activity: Activity[];
}

const RANGES: Range[] = ["Today", "This Week", "This Month"];

// Multiplies the daily figures to approximate the selected range
const RANGE_FACTOR: Record<Range, number> = {
    Today: 1,
    "This Week": 6.8,
    "This Month": 28.5,
};

const COMPARE_LABEL: Record<Range, string> = {
    Today: "vs yesterday",
    "This Week": "vs last week",
    "This Month": "vs last month",
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* ------------------------------------------------------------------ */
/*  Adapter: store/API record -> view model                            */
/*  Adjust the field names below to match your API response.           */
/* ------------------------------------------------------------------ */

// The API returns { count, restaurants: [...] }; accept either that or a bare array
const extractList = (data: unknown): unknown[] => {
    if (Array.isArray(data)) return data;
    const inner = (data as { restaurants?: unknown } | null | undefined)?.restaurants;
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
        name: raw?.restaurant_name ?? raw?.name ?? raw?.restaurantName ?? "Restaurant",
        city: raw?.city ?? raw?.branch ?? raw?.location ?? "",
        address: raw?.address ?? "",
        open:
            raw?.isOpen ??
            raw?.open ??
            (raw?.status ? String(raw.status).toLowerCase() === "open" : true),
        note: raw?.note,
        dailyRevenue: num(stats.dailyRevenue ?? raw?.dailyRevenue),
        dailyOrders: num(stats.dailyOrders ?? raw?.dailyOrders),
        rating: num(stats.rating ?? raw?.rating),
        reviews: num(stats.reviews ?? raw?.reviews ?? raw?.reviewCount),
        openComplaints: num(stats.openComplaints ?? raw?.openComplaints),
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
/*  Glassmorphism tokens (match the Sidebar)                           */
/* ------------------------------------------------------------------ */

const auroraStyle: React.CSSProperties = {
    background: "linear-gradient(160deg, #07080f 0%, #120f26 50%, #1c1232 100%)",
};

const glassCard: React.CSSProperties = {
    background:
        "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)",
    backdropFilter: "blur(22px) saturate(160%)",
    WebkitBackdropFilter: "blur(22px) saturate(160%)",
    border: "1px solid rgba(255,255,255,0.16)",
    boxShadow:
        "0 10px 32px rgba(0,0,0,0.30), inset 0 1px 0 rgba(255,255,255,0.30)",
};

const glassTile: React.CSSProperties = {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.10)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
};

const glassSelected: React.CSSProperties = {
    background:
        "linear-gradient(135deg, rgba(240,214,160,0.30) 0%, rgba(212,175,106,0.08) 100%)",
    backdropFilter: "blur(14px) saturate(180%)",
    WebkitBackdropFilter: "blur(14px) saturate(180%)",
    border: "1px solid rgba(240,214,160,0.55)",
    boxShadow:
        "0 10px 28px rgba(212,175,106,0.25), inset 0 1px 0 rgba(255,255,255,0.45)",
};

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const inr = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

const activityIcon = {
    complaint: { Icon: Clock, tint: "bg-rose-400/20 text-rose-200" },
    review: { Icon: Star, tint: "bg-amber-300/20 text-amber-200" },
    resolved: { Icon: CheckCircle2, tint: "bg-emerald-400/20 text-emerald-200" },
} as const;

function StateScreen({ title, message }: { title: string; message: string }) {
    return (
        <div
            className="relative grid min-h-screen place-items-center overflow-hidden p-6"
            style={auroraStyle}
        >
            <div className="rounded-3xl p-8 text-center" style={glassCard}>
                <h2 className="text-lg font-bold text-white">{title}</h2>
                <p className="mt-1 max-w-sm text-sm text-white/60">{message}</p>
            </div>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function OverView() {
    const [range, setRange] = useState<Range>("Today");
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

    const rawList = useMemo(() => extractList(rawRestaurants), [rawRestaurants]);
    const restaurants = useMemo(() => rawList.map(toRestaurant), [rawList]);

    // Selection lives in the store so the Sidebar and other pages share it
    const selectedId = selectedRestaurant?.id ?? null;

    // Default to the first restaurant when nothing is selected yet.
    // setSelectedRestaurant also saves the id to localStorage.
    useEffect(() => {
        if (!selectedRestaurant && rawList.length > 0) {
            setSelectedRestaurant(
                rawList[0] as Parameters<typeof setSelectedRestaurant>[0]
            );
        }
    }, [selectedRestaurant, rawList, setSelectedRestaurant]);

    const factor = RANGE_FACTOR[range];
    const selected =
        restaurants.find((r) => String(r.id) === String(selectedId)) ?? restaurants[0];

    if (loading && restaurants.length === 0) {
        return <StateScreen title="Loading restaurants" message="Fetching your outlets…" />;
    }
    if (error && restaurants.length === 0) {
        return (
            <StateScreen
                title="Couldn't load restaurants"
                message={typeof error === "string" ? error : "Check your connection and try again."}
            />
        );
    }
    if (!selected) {
        return (
            <StateScreen
                title="No restaurants yet"
                message="Add a restaurant to see its performance here."
            />
        );
    }

    const revenue = selected.dailyRevenue * factor;
    const orders = Math.round(selected.dailyOrders * factor);
    const avgOrder = orders > 0 ? revenue / orders : 0;
    const maxQty = Math.max(1, ...selected.dishes.map((d) => d.dailyQty));
    const growthUp = selected.growth >= 0;

    const pillBase =
        "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:text-sm";

    return (
        <div className="relative min-h-screen overflow-hidden" style={auroraStyle}>
            {/* Aurora orbs */}
            <span
                aria-hidden
                className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#d4af6a]/30 blur-3xl"
            />
            <span
                aria-hidden
                className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-[#7c5cff]/30 blur-3xl"
            />
            <span
                aria-hidden
                className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-[#c2527a]/25 blur-3xl"
            />

            <div className="relative p-5 sm:p-7">
                {/* Header & Date Range Selector */}
                <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-xl font-bold text-white sm:text-2xl">
                            Restaurant Overview
                        </h1>
                        <p className="mt-1 text-sm text-white/60">
                            Pick an outlet to see its orders, ratings and customer feedback.
                        </p>
                    </div>

                    <div
                        className="flex flex-wrap items-center gap-2"
                        role="group"
                        aria-label="Date range"
                    >
                        {RANGES.map((r) => (
                            <button
                                key={r}
                                type="button"
                                onClick={() => setRange(r)}
                                aria-pressed={range === r}
                                style={range === r ? glassSelected : glassTile}
                                className={`${pillBase} ${range === r
                                    ? "text-white"
                                    : "text-white/70 hover:bg-white/15 hover:text-white"
                                    }`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ---------------- Restaurant picker ---------------- */}
                <section
                    className="mb-6 rounded-3xl p-5 sm:p-6"
                    style={glassCard}
                    aria-labelledby="restaurants-heading"
                >
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h2
                                id="restaurants-heading"
                                className="text-base font-bold text-white"
                            >
                                Your Restaurants
                            </h2>
                            <p className="text-xs text-white/60">
                                Select a restaurant to view its performance
                            </p>
                        </div>
                        <span
                            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#f3e2b8]"
                            style={{
                                background: "rgba(212,175,106,0.16)",
                                border: "1px solid rgba(240,214,160,0.40)",
                            }}
                        >
                            <Store className="h-3.5 w-3.5" />
                            {restaurants.filter((r) => r.open).length} of {restaurants.length} open
                        </span>
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        {restaurants.map((r) => {
                            const isSelected = String(r.id) === String(selected.id);
                            return (
                                <button
                                    key={r.id}
                                    type="button"
                                    onClick={() => {
                                        const raw = rawList.find(
                                            // eslint-disable-next-line @typescript-eslint/no-explicit-any
                                            (x: any) => String(x?.id ?? x?._id) === String(r.id)
                                        );
                                        if (raw)
                                            setSelectedRestaurant(
                                                raw as Parameters<typeof setSelectedRestaurant>[0]
                                            );
                                    }}
                                    aria-pressed={isSelected}
                                    style={isSelected ? glassSelected : glassTile}
                                    className={`relative rounded-2xl p-4 text-left transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${isSelected
                                        ? ""
                                        : "hover:-translate-y-0.5 hover:bg-white/15"
                                        }`}
                                >
                                    {isSelected && (
                                        <span className="absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full bg-white/90 text-[#7a5a1e]">
                                            <Check className="h-3 w-3" strokeWidth={3} />
                                        </span>
                                    )}

                                    <div className="flex items-center gap-2.5 pr-6">
                                        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/15 text-white">
                                            <Store className="h-4 w-4" />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="truncate text-sm font-semibold text-white">
                                                {r.name}
                                            </p>
                                            <p className="flex items-center gap-1 truncate text-xs text-white/60">
                                                <MapPin className="h-3 w-3 shrink-0" />
                                                {r.city}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-4 flex items-end justify-between">
                                        <div>
                                            <p className="text-lg font-bold text-white">
                                                {inr(r.dailyRevenue * factor)}
                                            </p>
                                            <p className="text-xs text-white/60">
                                                {Math.round(r.dailyOrders * factor).toLocaleString("en-IN")} orders
                                            </p>
                                        </div>
                                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-200">
                                            <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
                                            {r.rating.toFixed(1)}
                                        </span>
                                    </div>

                                    <span
                                        className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-semibold ${r.open
                                            ? "bg-emerald-400/20 text-emerald-100"
                                            : "bg-slate-400/20 text-slate-200"
                                            }`}
                                    >
                                        <span
                                            className={`h-1.5 w-1.5 rounded-full ${r.open ? "bg-emerald-300" : "bg-slate-300"
                                                }`}
                                        />
                                        {r.open ? "Open now" : "Closed"}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* ---------------- Selected restaurant performance ---------------- */}
                <section
                    className="rounded-3xl p-5 sm:p-6"
                    style={glassCard}
                    aria-live="polite"
                    aria-labelledby="performance-heading"
                >
                    <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                        <div>
                            <h2
                                id="performance-heading"
                                className="text-lg font-bold text-white"
                            >
                                {selected.name} — {selected.city}
                            </h2>
                            <p className="mt-0.5 flex items-center gap-1 text-xs text-white/60">
                                <MapPin className="h-3 w-3" />
                                {selected.address} · {range}
                            </p>
                        </div>
                        <span
                            className={`inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${selected.open
                                ? "bg-emerald-400/20 text-emerald-100"
                                : "bg-slate-400/20 text-slate-200"
                                }`}
                        >
                            <span
                                className={`h-1.5 w-1.5 rounded-full ${selected.open ? "bg-emerald-300" : "bg-slate-300"
                                    }`}
                            />
                            {selected.open ? "Open now" : "Closed"}
                        </span>
                    </div>

                    {selected.note && (
                        <div
                            className="mb-5 rounded-2xl px-4 py-3 text-xs text-amber-100"
                            style={{
                                background: "rgba(251,191,36,0.14)",
                                border: "1px solid rgba(252,211,77,0.35)",
                            }}
                        >
                            {selected.note}
                        </div>
                    )}

                    {/* KPI grid */}
                    <div className="mb-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                        <div className="rounded-2xl p-4" style={glassTile}>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-white/70">Total Revenue</span>
                                <span className="rounded-xl bg-[#d4af6a]/20 p-2 text-[#f0d9a0]">
                                    <IndianRupee className="h-4 w-4" />
                                </span>
                            </div>
                            <p className="mt-3 text-2xl font-bold text-white">{inr(revenue)}</p>
                            <p
                                className={`mt-1.5 inline-flex items-center gap-1 text-xs font-medium ${growthUp ? "text-emerald-200" : "text-rose-200"
                                    }`}
                            >
                                {growthUp ? (
                                    <TrendingUp className="h-3.5 w-3.5" />
                                ) : (
                                    <TrendingDown className="h-3.5 w-3.5" />
                                )}
                                {growthUp ? "+" : ""}
                                {selected.growth}% {COMPARE_LABEL[range]}
                            </p>
                        </div>

                        <div className="rounded-2xl p-4" style={glassTile}>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-white/70">Orders Completed</span>
                                <span className="rounded-xl bg-violet-400/20 p-2 text-violet-200">
                                    <ShoppingBag className="h-4 w-4" />
                                </span>
                            </div>
                            <p className="mt-3 text-2xl font-bold text-white">
                                {orders.toLocaleString("en-IN")}
                            </p>
                            <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-violet-200">
                                <ArrowUpRight className="h-3.5 w-3.5" />
                                Avg. order value {inr(avgOrder)}
                            </p>
                        </div>

                        <div className="rounded-2xl p-4" style={glassTile}>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-white/70">Average Rating</span>
                                <span className="rounded-xl bg-amber-300/20 p-2 text-amber-200">
                                    <Star className="h-4 w-4 fill-amber-300" />
                                </span>
                            </div>
                            <p className="mt-3 text-2xl font-bold text-white">
                                {selected.rating.toFixed(1)} / 5.0
                            </p>
                            <p className="mt-1.5 text-xs text-white/60">
                                Based on {Math.round(selected.reviews * (range === "Today" ? 1 : factor / 2.5))} customer reviews
                            </p>
                        </div>

                        <div className="rounded-2xl p-4" style={glassTile}>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-white/70">Open Complaints</span>
                                <span className="rounded-xl bg-rose-400/20 p-2 text-rose-200">
                                    <MessageSquareWarning className="h-4 w-4" />
                                </span>
                            </div>
                            <p className="mt-3 text-2xl font-bold text-white">
                                {String(selected.openComplaints).padStart(2, "0")}
                            </p>
                            <p
                                className={`mt-1.5 text-xs font-medium ${selected.awaiting > 0 ? "text-rose-200" : "text-emerald-200"
                                    }`}
                            >
                                {selected.awaiting > 0
                                    ? `${selected.awaiting} awaiting response`
                                    : "Nothing awaiting response"}
                            </p>
                        </div>
                    </div>

                    {/* Trend + Top dishes */}
                    <div className="mb-5 grid gap-4 lg:grid-cols-[1.1fr_.9fr]">
                        <div className="rounded-2xl p-5" style={glassTile}>
                            <div className="mb-4">
                                <h3 className="text-base font-bold text-white">Revenue Trend</h3>
                                <p className="text-xs text-white/60">Daily revenue, last 7 days</p>
                            </div>

                            <div className="flex h-40 items-end gap-2.5">
                                {selected.trend.map((h, i) => (
                                    <div
                                        key={DAYS[i]}
                                        className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                                    >
                                        <div
                                            className="w-full rounded-t-lg"
                                            style={{
                                                height: `${h}%`,
                                                background:
                                                    i === selected.trend.length - 1
                                                        ? "linear-gradient(180deg, rgba(244,222,170,0.95), rgba(212,175,106,0.50))"
                                                        : "linear-gradient(180deg, rgba(255,255,255,0.45), rgba(255,255,255,0.12))",
                                                border: "1px solid rgba(255,255,255,0.25)",
                                                borderBottom: "none",
                                            }}
                                            title={inr((selected.dailyRevenue * h) / 100)}
                                        />
                                        <span className="text-[11px] text-white/60">{DAYS[i]}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-2xl p-5" style={glassTile}>
                            <div className="mb-4 flex items-center justify-between">
                                <div>
                                    <h3 className="text-base font-bold text-white">Top Selling Dishes</h3>
                                    <p className="text-xs text-white/60">Most ordered · {range}</p>
                                </div>
                                <UtensilsCrossed className="h-4 w-4 text-[#f0d9a0]" />
                            </div>

                            <ul className="space-y-3.5">
                                {selected.dishes.map((d, i) => {
                                    const qty = Math.round(d.dailyQty * factor);
                                    return (
                                        <li key={d.name}>
                                            <div className="flex items-center justify-between gap-3">
                                                <div className="flex min-w-0 items-center gap-3">
                                                    <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-white/15 text-xs font-bold text-white">
                                                        {i + 1}
                                                    </span>
                                                    <div className="min-w-0">
                                                        <p className="truncate text-sm font-semibold text-white">
                                                            {d.name}
                                                        </p>
                                                        <p className="text-xs text-white/60">
                                                            {qty.toLocaleString("en-IN")} orders · {inr(d.price)}
                                                        </p>
                                                    </div>
                                                </div>
                                                <span className="shrink-0 text-sm font-bold text-white">
                                                    {inr(qty * d.price)}
                                                </span>
                                            </div>
                                            <div className="ml-10 mt-1.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                                                <div
                                                    className="h-full rounded-full bg-[#e0c27f]/80"
                                                    style={{ width: `${(d.dailyQty / maxQty) * 100}%` }}
                                                />
                                            </div>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>
                    </div>

                    {/* Recent activity */}
                    <div className="rounded-2xl p-5" style={glassTile}>
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="text-base font-bold text-white">Recent Activity</h3>
                            <span className="text-xs font-medium text-white/60">{selected.city}</span>
                        </div>

                        <div className="grid gap-3 md:grid-cols-3">
                            {selected.activity.map((a) => {
                                const { Icon, tint } = activityIcon[a.kind];
                                return (
                                    <div
                                        key={a.title}
                                        className="flex items-start gap-3 rounded-xl p-3.5"
                                        style={{
                                            background: "rgba(255,255,255,0.05)",
                                            border: "1px solid rgba(255,255,255,0.08)",
                                        }}
                                    >
                                        <span className={`mt-0.5 rounded-lg p-2 ${tint}`}>
                                            <Icon className="h-4 w-4" />
                                        </span>
                                        <div>
                                            <p className="text-sm font-semibold text-white">{a.title}</p>
                                            <p className="mt-0.5 text-xs text-white/60">{a.meta}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}