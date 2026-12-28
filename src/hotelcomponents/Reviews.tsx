
import { useEffect, useMemo, useState } from "react";
import {
    Star,
    MessageSquare,
    TrendingUp,
    Filter,
    ChevronDown,
    Loader2,
    RefreshCw,
} from "lucide-react";

import { useOwnerReviewStore } from "../store/useOwnerReviewStore";
import { useRestaurantStore } from "../store/restaurant.store";

// Star rating component
function Stars({ rating }: { rating: number }) {
    return (
        <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, index) => (
                <Star
                    key={index}
                    className={`size-3.5 ${
                        index < rating
                            ? "fill-amber-400 text-amber-400"
                            : "fill-zinc-800 text-zinc-700"
                    }`}
                />
            ))}
        </div>
    );
}

export default function Reviews() {
    const [activeFilter, setActiveFilter] = useState("All");
    const [sortBy, setSortBy] = useState("Recent");

    // Selected restaurant
    const { selectedRestaurant } = useRestaurantStore();

    const restaurantId = selectedRestaurant?.id
        ? String(selectedRestaurant.id)
        : null;

    // Owner review store
    const {
        reviews,
        summary,
        restaurant,
        loading,
        error,
        getOwnerReviews,
    } = useOwnerReviewStore();

    // Fetch reviews whenever selected branch changes
    useEffect(() => {
        if (restaurantId) {
            getOwnerReviews(restaurantId);
        }
    }, [restaurantId, getOwnerReviews]);

    // Rating distribution
    const distribution = useMemo(() => {
        if (!summary) return [];

        const total = Number(summary.total_reviews);

        return [
            { rating: 5, count: summary.five_star },
            { rating: 4, count: summary.four_star },
            { rating: 3, count: summary.three_star },
            { rating: 2, count: summary.two_star },
            { rating: 1, count: summary.one_star },
        ].map((item) => ({
            ...item,
            percentage:
                total > 0
                    ? (Number(item.count) / total) * 100
                    : 0,
        }));
    }, [summary]);

    // Filter and sort reviews
    const filteredReviews = useMemo(() => {
        let result =
            activeFilter === "All"
                ? [...reviews]
                : reviews.filter(
                      (review) =>
                          review.rating === Number(activeFilter)
                  );

        if (sortBy === "Highest rated") {
            result.sort((a, b) => b.rating - a.rating);
        } else if (sortBy === "Lowest rated") {
            result.sort((a, b) => a.rating - b.rating);
        } else {
            result.sort(
                (a, b) =>
                    new Date(b.created_at).getTime() -
                    new Date(a.created_at).getTime()
            );
        }

        return result;
    }, [reviews, activeFilter, sortBy]);

    // Format date
    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "numeric",
            month: "short",
            year: "numeric",
        });
    };

    // No restaurant selected
    if (!restaurantId) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center bg-zinc-950 px-4 text-center">
                <div>
                    <MessageSquare className="mx-auto size-9 text-zinc-600" />

                    <p className="mt-3 text-sm text-zinc-400">
                        Please select a restaurant branch.
                    </p>
                </div>
            </div>
        );
    }

    // Initial loading state
    if (loading && !summary) {
        return (
            <div className="flex min-h-[60vh] items-center justify-center bg-zinc-950">
                <div className="text-center">
                    <Loader2 className="mx-auto size-8 animate-spin text-amber-400" />

                    <p className="mt-3 text-sm text-zinc-400">
                        Loading customer reviews...
                    </p>
                </div>
            </div>
        );
    }

    // Error state
    if (error && !summary) {
        return (
            <div className="flex min-h-[60vh] flex-col items-center justify-center bg-zinc-950 px-4 text-center">
                <MessageSquare className="size-10 text-zinc-600" />

                <p className="mt-4 text-sm text-red-400">
                    {error}
                </p>

                <button
                    onClick={() => getOwnerReviews(restaurantId)}
                    className="mt-5 flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-semibold text-black transition hover:bg-amber-300"
                >
                    <RefreshCw className="size-4" />
                    Try again
                </button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 p-4 text-white sm:p-6 lg:p-8">
            <div className="mx-auto max-w-7xl space-y-7">

                {/* Header */}
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-amber-400">
                            Customer feedback
                        </p>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Reviews & Ratings
                        </h1>

                        <p className="mt-2 text-sm text-zinc-500">
                            Understand what customers think about your restaurant.
                        </p>

                        {restaurant && (
                            <p className="mt-2 text-sm font-medium text-zinc-300">
                                {restaurant.restaurant_name}
                            </p>
                        )}
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3">
                        <MessageSquare className="size-4 text-amber-400" />

                        <span className="text-sm font-medium text-zinc-300">
                            Customer feedback
                        </span>
                    </div>
                </div>

                {/* Background loading indicator */}
                {loading && (
                    <div className="flex items-center gap-2 text-xs text-amber-400">
                        <Loader2 className="size-3.5 animate-spin" />
                        Updating reviews...
                    </div>
                )}

                {/* Background error */}
                {error && (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-red-500/20 bg-red-500/5 px-4 py-3">
                        <p className="text-sm text-red-400">
                            {error}
                        </p>

                        <button
                            onClick={() => getOwnerReviews(restaurantId)}
                            className="shrink-0 text-xs font-semibold text-amber-400 hover:text-amber-300"
                        >
                            Retry
                        </button>
                    </div>
                )}

                {/* Summary */}
                <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">

                    {/* Average rating */}
                    <div className="relative overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-zinc-950 p-6">
                        <div className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-amber-500/10 blur-3xl" />

                        <div className="relative">
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-zinc-400">
                                    Overall rating
                                </p>

                                <div className="grid size-10 place-items-center rounded-xl bg-amber-400/10">
                                    <Star className="size-5 fill-amber-400 text-amber-400" />
                                </div>
                            </div>

                            <div className="mt-7 flex items-end gap-3">
                                <span className="text-6xl font-bold tracking-tighter">
                                    {Number(
                                        summary?.average_rating ?? 0
                                    ).toFixed(1)}
                                </span>

                                <div className="pb-2">
                                    <Stars
                                        rating={Math.round(
                                            Number(
                                                summary?.average_rating ?? 0
                                            )
                                        )}
                                    />

                                    <p className="mt-1.5 text-xs text-zinc-500">
                                        Out of 5.0
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 flex items-center gap-2 border-t border-zinc-800 pt-5">
                                <div className="grid size-9 place-items-center rounded-lg bg-emerald-500/10">
                                    <TrendingUp className="size-4 text-emerald-400" />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-zinc-200">
                                        {summary?.total_reviews ?? 0} reviews
                                    </p>

                                    <p className="text-xs text-zinc-500">
                                        Total customer ratings
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Rating distribution */}
                    <div className="rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6">
                        <div className="mb-6 flex items-center justify-between">
                            <div>
                                <h2 className="font-semibold">
                                    Rating distribution
                                </h2>

                                <p className="mt-1 text-xs text-zinc-500">
                                    Breakdown of customer ratings
                                </p>
                            </div>

                            <span className="rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-1.5 text-xs text-zinc-400">
                                {summary?.total_reviews ?? 0} total
                            </span>
                        </div>

                        <div className="space-y-4">
                            {distribution.map((item) => (
                                <div
                                    key={item.rating}
                                    className="flex items-center gap-3"
                                >
                                    <span className="w-3 text-sm font-medium text-zinc-300">
                                        {item.rating}
                                    </span>

                                    <Star className="size-3.5 fill-amber-400 text-amber-400" />

                                    <div className="h-2 flex-1 overflow-hidden rounded-full bg-zinc-800">
                                        <div
                                            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-yellow-300 transition-all"
                                            style={{
                                                width: `${item.percentage}%`,
                                            }}
                                        />
                                    </div>

                                    <span className="w-7 text-right text-xs tabular-nums text-zinc-500">
                                        {item.count}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Customer reviews */}
                <section className="space-y-5">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                        <div>
                            <h2 className="text-lg font-semibold">
                                Customer reviews
                            </h2>

                            <p className="mt-1 text-xs text-zinc-500">
                                Read feedback shared by your customers.
                            </p>
                        </div>

                        <div className="flex items-center gap-2">
                            <Filter className="size-4 text-zinc-500" />

                            <div className="relative">
                                <select
                                    value={sortBy}
                                    onChange={(e) =>
                                        setSortBy(e.target.value)
                                    }
                                    className="appearance-none rounded-xl border border-zinc-800 bg-zinc-900 py-2.5 pl-3 pr-9 text-xs font-medium text-zinc-300 outline-none transition focus:border-amber-500"
                                >
                                    <option>Recent</option>
                                    <option>Highest rated</option>
                                    <option>Lowest rated</option>
                                </select>

                                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 size-3.5 -translate-y-1/2 text-zinc-500" />
                            </div>
                        </div>
                    </div>

                    {/* Rating filters */}
                    <div className="flex flex-wrap gap-2">
                        {["All", "5", "4", "3", "2", "1"].map(
                            (filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`rounded-xl border px-4 py-2 text-xs font-semibold transition ${
                                        activeFilter === filter
                                            ? "border-amber-400 bg-amber-400 text-black"
                                            : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-600 hover:text-white"
                                    }`}
                                >
                                    {filter === "All"
                                        ? "All reviews"
                                        : `${filter} ★`}
                                </button>
                            )
                        )}
                    </div>

                    {/* Review cards */}
                    <div className="grid gap-3">
                        {filteredReviews.length > 0 ? (
                            filteredReviews.map((review) => {
                                const customerName =
                                    review.customer_name?.trim() ||
                                    "Anonymous Customer";

                                const initial =
                                    customerName === "Anonymous Customer"
                                        ? "A"
                                        : customerName
                                              .charAt(0)
                                              .toUpperCase();

                                return (
                                    <article
                                        key={review.id}
                                        className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5 transition hover:border-zinc-700 sm:p-6"
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="grid size-11 shrink-0 place-items-center rounded-xl border border-amber-400/10 bg-amber-400/10 text-sm font-bold text-amber-300">
                                                {initial}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                                                    <div>
                                                        <h3 className="text-sm font-semibold text-zinc-100">
                                                            {customerName}
                                                        </h3>

                                                        <p className="mt-1 text-xs text-zinc-500">
                                                            {formatDate(
                                                                review.created_at
                                                            )}
                                                            {" · "}
                                                            Table{" "}
                                                            {review.table_no ??
                                                                "N/A"}
                                                        </p>
                                                    </div>

                                                    <div className="flex items-center gap-2">
                                                        <Stars
                                                            rating={review.rating}
                                                        />

                                                        <span className="text-xs font-semibold text-zinc-400">
                                                            {review.rating}.0
                                                        </span>
                                                    </div>
                                                </div>

                                                <p className="mt-4 text-sm leading-7 text-zinc-400">
                                                    {review.review_message ||
                                                        "No written feedback provided."}
                                                </p>
                                            </div>
                                        </div>
                                    </article>
                                );
                            })
                        ) : (
                            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 px-5 py-12 text-center">
                                <MessageSquare className="mx-auto size-8 text-zinc-600" />

                                <p className="mt-3 text-sm font-medium text-zinc-300">
                                    No reviews found
                                </p>

                                <p className="mt-1 text-xs text-zinc-500">
                                    {reviews.length === 0
                                        ? "Your customers haven't submitted any reviews yet."
                                        : "There are no reviews with this rating."}
                                </p>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
