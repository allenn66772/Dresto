
import { useEffect, useMemo, useState } from "react";
import {
    Search,
    CheckCircle2,
    Clock,
    AlertCircle,
    MessageSquare,
    Loader2,
    RefreshCw
} from "lucide-react";

import { useOwnerComplaintStore } from "../store/useOwnerComplaintStore";
import { useRestaurantStore } from "../store/restaurant.store";

import type {
    ComplaintStatus,
    ComplaintType,
    RestaurantComplaint
} from "../types/ComplaintTypes";

const statusLabels: Record<ComplaintStatus, string> = {
    pending: "Pending",
    acknowledged: "Acknowledged",
    investigating: "Investigating",
    resolved: "Resolved",
    rejected: "Rejected"
};

const complaintTypeLabels: Record<ComplaintType, string> = {
    food_quality: "Food Quality",
    service: "Service",
    cleanliness: "Cleanliness",
    billing: "Billing",
    staff_behavior: "Staff Behaviour",
    ambience: "Ambience",
    other: "Other"
};

const statusStyles: Record<ComplaintStatus, string> = {
    pending: "bg-rose-500/15 text-rose-400",
    acknowledged: "bg-blue-500/15 text-blue-400",
    investigating: "bg-amber-500/15 text-amber-400",
    resolved: "bg-emerald-500/15 text-emerald-400",
    rejected: "bg-neutral-500/15 text-neutral-400"
};

const filters = [
    { label: "All", value: "All" },
    { label: "Pending", value: "pending" },
    { label: "Acknowledged", value: "acknowledged" },
    { label: "Investigating", value: "investigating" },
    { label: "Resolved", value: "resolved" },
    { label: "Rejected", value: "rejected" }
];

const formatDate = (date: string) => {
    return new Date(date).toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit"
    });
};

const getInitials = (name: string | null) => {
    if (!name?.trim()) return "AN";

    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join("");
};

export default function Complaints() {
    const [statusFilter, setStatusFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const { selectedRestaurant } = useRestaurantStore();

    const {
        complaints,
        summary,
        restaurant,
        loading,
        error,
        getOwnerComplaints
    } = useOwnerComplaintStore();

    const restaurantId = selectedRestaurant?.id
        ? String(selectedRestaurant.id)
        : null;

    useEffect(() => {
        if (restaurantId) {
            getOwnerComplaints(restaurantId);
        }
    }, [restaurantId, getOwnerComplaints]);

    const filteredComplaints = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();

        return complaints.filter((complaint) => {
            const matchesStatus =
                statusFilter === "All" ||
                complaint.status === statusFilter;

            const matchesSearch =
                !query ||
                complaint.customer_name?.toLowerCase().includes(query) ||
                complaint.subject.toLowerCase().includes(query) ||
                complaint.description.toLowerCase().includes(query) ||
                complaint.complaint_type.toLowerCase().includes(query);

            return matchesStatus && matchesSearch;
        });
    }, [complaints, statusFilter, searchQuery]);

    const card =
        "rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-5";

    const orange =
        "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/20";

    const pill =
        "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition";

    const activePill = "border-orange-500 bg-orange-500 text-white";

    const inactivePill =
        "border-white/10 bg-white/5 text-neutral-300 hover:bg-white/10";

    // No restaurant selected
    if (!restaurantId) {
        return (
            <div className="min-h-screen bg-neutral-950 p-6 text-white">
                <div className="mx-auto max-w-6xl">
                    <div className={card}>
                        <h2 className="text-xl font-bold">
                            No Restaurant Selected
                        </h2>
                        <p className="mt-2 text-sm text-neutral-400">
                            Select a restaurant branch to view its customer
                            complaints.
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // Initial loading
    if (loading && !summary) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-neutral-950 text-white">
                <div className="flex flex-col items-center gap-3">
                    <Loader2 className="size-8 animate-spin text-orange-500" />
                    <p className="text-sm text-neutral-400">
                        Loading complaints...
                    </p>
                </div>
            </div>
        );
    }

    // Error state
    if (error && !summary) {
        return (
            <div className="min-h-screen bg-neutral-950 p-6 text-white">
                <div className={`mx-auto max-w-6xl ${card}`}>
                    <AlertCircle className="mb-3 size-8 text-rose-400" />

                    <h2 className="text-xl font-bold">
                        Unable to load complaints
                    </h2>

                    <p className="mt-2 text-sm text-neutral-400">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={() => getOwnerComplaints(restaurantId)}
                        className={`mt-5 flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${orange}`}
                    >
                        <RefreshCw className="size-4" />
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-950 text-white">
            <div className="mx-auto max-w-6xl space-y-5 p-4 sm:p-7">

                {/* Header */}
                <header>
                    <h1 className="text-3xl font-extrabold">
                        Customer Complaints
                    </h1>

                    <p className="mt-1 text-sm text-neutral-400">
                        Track and manage customer issues
                        {restaurant?.restaurant_name
                            ? ` at ${restaurant.restaurant_name}`
                            : ""}
                        .
                    </p>
                </header>

                {/* Summary cards */}
                <section className="grid gap-3 sm:grid-cols-3">

                    <div className={card}>
                        <p className="flex items-center justify-between text-sm text-neutral-400">
                            Pending Complaints
                            <AlertCircle className="size-5 text-rose-400" />
                        </p>

                        <p className="mt-2 text-3xl font-bold">
                            {summary?.pending ?? 0}
                        </p>

                        <p className="mt-1 text-xs text-neutral-400">
                            Awaiting attention
                        </p>
                    </div>

                    <div className={card}>
                        <p className="flex items-center justify-between text-sm text-neutral-400">
                            In Progress
                            <Clock className="size-5 text-amber-400" />
                        </p>

                        <p className="mt-2 text-3xl font-bold">
                            {(summary?.acknowledged ?? 0) +
                                (summary?.investigating ?? 0)}
                        </p>

                        <p className="mt-1 text-xs text-neutral-400">
                            Acknowledged and investigating
                        </p>
                    </div>

                    <div className={card}>
                        <p className="flex items-center justify-between text-sm text-neutral-400">
                            Resolved Complaints
                            <CheckCircle2 className="size-5 text-emerald-400" />
                        </p>

                        <p className="mt-2 text-3xl font-bold">
                            {summary?.resolved ?? 0}
                        </p>

                        <p className="mt-1 text-xs text-neutral-400">
                            Successfully resolved
                        </p>
                    </div>

                </section>

                {/* Search */}
                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-neutral-500" />

                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search customer, subject or complaint..."
                        className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pr-4 pl-11 text-sm placeholder:text-neutral-500 focus:border-orange-500 focus:outline-none"
                    />
                </div>

                {/* Filters */}
                <div className="flex gap-2 overflow-x-auto pb-1">
                    {filters.map((filter) => (
                        <button
                            key={filter.value}
                            type="button"
                            onClick={() => setStatusFilter(filter.value)}
                            className={`${pill} ${
                                statusFilter === filter.value
                                    ? activePill
                                    : inactivePill
                            }`}
                        >
                            {filter.label}
                            {filter.value === "All" &&
                                ` (${summary?.total_complaints ?? 0})`}
                        </button>
                    ))}
                </div>

                {/* Background refresh error */}
                {error && (
                    <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-400">
                        {error}
                    </div>
                )}

                {/* Complaint list */}
                <div className="space-y-4">

                    {filteredComplaints.length === 0 ? (
                        <div className={`${card} py-12 text-center`}>
                            <MessageSquare className="mx-auto size-10 text-neutral-500" />

                            <h3 className="mt-3 font-semibold">
                                No complaints found
                            </h3>

                            <p className="mt-1 text-sm text-neutral-400">
                                {complaints.length === 0
                                    ? "There are no customer complaints for this branch yet."
                                    : "Try changing your search or status filter."}
                            </p>
                        </div>
                    ) : (
                        filteredComplaints.map(
                            (complaint: RestaurantComplaint) => (
                                <div
                                    key={complaint.id}
                                    className={card}
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-3">

                                        {/* Customer information */}
                                        <div className="flex items-start gap-3">

                                            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-orange-500/15 font-semibold text-orange-400">
                                                {getInitials(
                                                    complaint.customer_name
                                                )}
                                            </div>

                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">

                                                    <h3 className="font-semibold">
                                                        {complaint.customer_name ||
                                                            "Anonymous Customer"}
                                                    </h3>

                                                    <span
                                                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                            statusStyles[
                                                                complaint.status
                                                            ]
                                                        }`}
                                                    >
                                                        {
                                                            statusLabels[
                                                                complaint.status
                                                            ]
                                                        }
                                                    </span>

                                                    <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-neutral-300">
                                                        {
                                                            complaintTypeLabels[
                                                                complaint.complaint_type
                                                            ]
                                                        }
                                                    </span>

                                                </div>

                                                <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-neutral-400">

                                                    <span>
                                                        Complaint #{complaint.id}
                                                    </span>

                                                    <span>
                                                        {formatDate(
                                                            complaint.created_at
                                                        )}
                                                    </span>

                                                </div>
                                            </div>
                                        </div>

                                    </div>

                                    {/* Subject */}
                                    <h4 className="mt-4 font-semibold text-neutral-100">
                                        {complaint.subject}
                                    </h4>

                                    {/* Description */}
                                    <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                                        {complaint.description}
                                    </p>

                                    {/* Staff handling information */}
                                    {complaint.handled_by_staff && (
                                        <div className="mt-4 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-neutral-400">
                                            Handled by:{" "}
                                            <span className="font-semibold text-neutral-200">
                                                {complaint.handled_by_staff}
                                            </span>
                                        </div>
                                    )}

                                    {/* Resolution note */}
                                    {complaint.resolution_note && (
                                        <div className="mt-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-3 text-sm text-neutral-200">
                                            <span className="font-semibold text-emerald-400">
                                                Resolution:
                                            </span>{" "}
                                            {complaint.resolution_note}
                                        </div>
                                    )}

                                    {/* Resolved date */}
                                    {complaint.resolved_at && (
                                        <p className="mt-3 text-xs text-neutral-500">
                                            Resolved on:{" "}
                                            {formatDate(
                                                complaint.resolved_at
                                            )}
                                        </p>
                                    )}

                                </div>
                            )
                        )
                    )}

                </div>
            </div>
        </div>
    );
}
