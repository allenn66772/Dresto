
import { useEffect, useMemo, useState } from "react";
import {
    Receipt,
    Droplets,
    HandHelping,
    MoreHorizontal,
    RefreshCw,
    Loader2,
    AlertCircle,
    CheckCircle2,
    Clock,
    Bell,
    X,
} from "lucide-react";

import { useAssistanceStore } from "../store/assistanceStore";

import type {
    AssistanceRequest,
    AssistanceRequestType,
    AssistanceRequestStatus,
} from "../types/assistance.types";

type StatusFilter = AssistanceRequestStatus | "all";
type TypeFilter = AssistanceRequestType | "all";

const STATUSES: AssistanceRequestStatus[] = [
    "pending",
    "acknowledged",
    "completed",
    "cancelled",
];

const UPDATABLE_STATUSES: Exclude<
    AssistanceRequestStatus,
    "pending"
>[] = ["acknowledged", "completed", "cancelled"];

const TYPES: AssistanceRequestType[] = [
    "bill",
    "water",
    "condiments",
    "assistance",
    "other",
];

const statusLabels: Record<AssistanceRequestStatus, string> = {
    pending: "Pending",
    acknowledged: "On the way",
    completed: "Done",
    cancelled: "Cancelled",
};

const typeLabels: Record<AssistanceRequestType, string> = {
    bill: "Bill",
    water: "Water",
    condiments: "Condiments",
    assistance: "Assistance",
    other: "Other",
};

const statusStyle: Record<AssistanceRequestStatus, string> = {
    pending: "border-yellow-500/40 bg-yellow-500/10 text-yellow-400",
    acknowledged: "border-yellow-500/40 bg-yellow-500/10 text-yellow-400",
    completed: "border-green-500/40 bg-green-500/10 text-green-400",
    cancelled: "border-red-500/40 bg-red-500/10 text-red-400",
};

function formatTime(dateString: string) {
    const date = new Date(dateString);

    if (Number.isNaN(date.getTime())) return "Unknown time";

    return new Intl.DateTimeFormat("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "short",
    }).format(date);
}

function getRelativeTime(dateString: string) {
    const date = new Date(dateString);
    const timestamp = date.getTime();

    if (Number.isNaN(timestamp)) return "";

    const difference = Math.max(0, Date.now() - timestamp);
    const minutes = Math.floor(difference / 60000);

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes} min ago`;

    const hours = Math.floor(minutes / 60);

    if (hours < 24) return `${hours} hr ago`;

    return `${Math.floor(hours / 24)} days ago`;
}

function StatusBadge({
    status,
}: {
    status: AssistanceRequestStatus;
}) {
    return (
        <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle[status]}`}
        >
            {statusLabels[status]}
        </span>
    );
}

function TypeIcon({
    type,
}: {
    type: AssistanceRequestType;
}) {
    const common = "h-5 w-5";

    switch (type) {
        case "bill":
            return <Receipt className={common} />;

        case "water":
            return <Droplets className={common} />;

        case "condiments":
            return <MoreHorizontal className={common} />;

        case "assistance":
            return <HandHelping className={common} />;

        default:
            return <Bell className={common} />;
    }
}

export default function CustomerRequests() {
    const {
        requests,
        loading,
        error,
        fetchRequests,
        updateRequestStatus,
        connectAssistanceListeners,
        disconnectAssistanceListeners,
        clearError,
    } = useAssistanceStore();

    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
    const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
    const [draftStatus, setDraftStatus] =
        useState<AssistanceRequestStatus>("pending");

    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [actionError, setActionError] = useState("");

    // Fetch requests and initialize Socket.IO listeners.
    useEffect(() => {
        fetchRequests();
        connectAssistanceListeners();

        return () => {
            disconnectAssistanceListeners();
        };
    }, [
        fetchRequests,
        connectAssistanceListeners,
        disconnectAssistanceListeners,
    ]);

    // Filter requests.
    const visible = useMemo(() => {
        return requests.filter((request) => {
            const matchesStatus =
                statusFilter === "all" ||
                request.status === statusFilter;

            const matchesType =
                typeFilter === "all" ||
                request.request_type === typeFilter;

            return matchesStatus && matchesType;
        });
    }, [requests, statusFilter, typeFilter]);

    const selected =
        requests.find((request) => request.id === selectedId) ?? null;

    // Keep selected request status synchronized with socket updates.
    useEffect(() => {
        if (!selected) return;

        setDraftStatus(selected.status);
    }, [selected?.status, selected?.id]);

    // Automatically select the first visible request.
    useEffect(() => {
        if (visible.length === 0) {
            if (selectedId !== null) {
                setSelectedId(null);
            }
            return;
        }

        const selectedIsVisible = visible.some(
            (request) => request.id === selectedId
        );

        if (!selectedIsVisible) {
            setSelectedId(visible[0].id);
            setDraftStatus(visible[0].status);
            setSaved(false);
            setActionError("");
        }
    }, [visible, selectedId]);

    const selectRequest = (request: AssistanceRequest) => {
        setSelectedId(request.id);
        setDraftStatus(request.status);
        setSaved(false);
        setActionError("");
    };

    // Update request status.
    const saveStatus = async () => {
        if (!selected || draftStatus === selected.status) return;
        if (draftStatus === "pending") return;

        try {
            setSaving(true);
            setSaved(false);
            setActionError("");

            await updateRequestStatus(selected.id, draftStatus);

            setSaved(true);
        } catch (error) {
            console.error("Status update failed:", error);

            setActionError(
                "Unable to update request status. Please try again."
            );
        } finally {
            setSaving(false);
        }
    };

    const count = (status: AssistanceRequestStatus) =>
        requests.filter((request) => request.status === status).length;

    const statusButtonStyle = {
        acknowledged: {
            selected:
                "border-yellow-400 bg-yellow-400 text-black shadow-lg shadow-yellow-500/10",
            normal:
                "border-yellow-500/40 bg-yellow-500/10 text-yellow-400 hover:bg-yellow-500/20",
        },
        completed: {
            selected:
                "border-green-400 bg-green-400 text-black shadow-lg shadow-green-500/10",
            normal:
                "border-green-500/40 bg-green-500/10 text-green-400 hover:bg-green-500/20",
        },
        cancelled: {
            selected:
                "border-red-400 bg-red-400 text-black shadow-lg shadow-red-500/10",
            normal:
                "border-red-500/40 bg-red-500/10 text-red-400 hover:bg-red-500/20",
        },
    };

    return (
        <div className="min-h-full bg-black text-white">

            {/* Header */}
            <header className="border-b border-neutral-800">
                <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-end md:justify-between lg:px-8">

                    <div>
                        <div className="mb-3 flex items-center gap-2 text-neutral-400">
                            <Bell className="h-4 w-4" />

                            <span className="text-xs font-semibold uppercase tracking-[0.2em]">
                                Staff dashboard
                            </span>
                        </div>

                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
                            Table requests
                        </h1>

                        <p className="mt-2 max-w-md text-sm leading-relaxed text-neutral-400">
                            See what guests are asking for at their tables
                            and update each request as your team serves it.
                        </p>
                    </div>

                    {/* Status counts */}
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {STATUSES.map((status) => (
                            <div
                                key={status}
                                className="min-w-[85px] rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3 text-center"
                            >
                                <p className="text-2xl font-bold leading-none">
                                    {count(status)}
                                </p>

                                <p className="mt-2 text-xs text-neutral-400">
                                    {statusLabels[status]}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </header>

            <main className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 lg:grid-cols-5 lg:gap-8 lg:px-8">

                {/* Request list */}
                <section className="min-w-0 lg:col-span-3">

                    <div className="mb-5 flex items-center justify-between gap-3">
                        <h2 className="text-lg font-semibold">
                            Incoming requests

                            <span className="ml-2 text-sm font-normal text-neutral-500">
                                ({requests.length})
                            </span>
                        </h2>

                        <button
                            type="button"
                            onClick={() => fetchRequests()}
                            disabled={loading}
                            className="flex items-center gap-2 rounded-xl border border-neutral-700 px-4 py-2.5 text-sm font-medium text-neutral-300 transition hover:border-white hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <RefreshCw
                                className={`h-4 w-4 ${
                                    loading ? "animate-spin" : ""
                                }`}
                            />
                            Refresh
                        </button>
                    </div>

                    {/* Filters */}
                    <div className="mb-5 space-y-3">

                        {/* Request type filters */}
                        <div className="flex flex-wrap gap-2">
                            {(["all", ...TYPES] as TypeFilter[]).map(
                                (type) => (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setTypeFilter(type)}
                                        className={`rounded-full border px-4 py-2 text-xs font-medium transition sm:text-sm ${
                                            typeFilter === type
                                                ? "border-white bg-white text-black"
                                                : "border-neutral-700 bg-neutral-950 text-neutral-400 hover:border-white hover:text-white"
                                        }`}
                                    >
                                        {type === "all"
                                            ? "All requests"
                                            : typeLabels[type]}
                                    </button>
                                )
                            )}
                        </div>

                        {/* Status filters */}
                        <div className="flex flex-wrap gap-2">
                            {(["all", ...STATUSES] as StatusFilter[]).map(
                                (status) => (
                                    <button
                                        key={status}
                                        type="button"
                                        onClick={() => setStatusFilter(status)}
                                        className={`rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                                            statusFilter === status
                                                ? "border-white bg-neutral-800 text-white"
                                                : "border-neutral-800 text-neutral-400 hover:border-white hover:text-white"
                                        }`}
                                    >
                                        {status === "all"
                                            ? "Any status"
                                            : statusLabels[status]}
                                    </button>
                                )
                            )}
                        </div>
                    </div>

                    {/* Store error */}
                    {error && (
                        <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-900 bg-red-950/20 p-4">

                            <div className="flex items-center gap-2 text-sm text-red-400">
                                <AlertCircle className="h-5 w-5 shrink-0" />
                                {error}
                            </div>

                            <button
                                type="button"
                                onClick={clearError}
                                className="rounded-lg p-1 text-neutral-400 transition hover:bg-white/10 hover:text-white"
                                aria-label="Dismiss error"
                            >
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    )}

                    {/* Status update error */}
                    {actionError && (
                        <div className="mb-4 flex items-center gap-2 rounded-xl border border-red-900 bg-red-950/20 p-4 text-sm text-red-400">
                            <AlertCircle className="h-5 w-5 shrink-0" />
                            {actionError}
                        </div>
                    )}

                    {/* Loading */}
                    {loading && requests.length === 0 && (
                        <div className="flex flex-col items-center justify-center rounded-2xl border border-neutral-800 bg-neutral-950 py-16">
                            <Loader2 className="h-7 w-7 animate-spin text-neutral-400" />

                            <p className="mt-3 text-sm text-neutral-500">
                                Loading table requests...
                            </p>
                        </div>
                    )}

                    {/* Empty state */}
                    {!loading && visible.length === 0 && (
                        <div className="rounded-2xl border border-neutral-800 bg-neutral-950 px-6 py-16 text-center">
                            <Bell className="mx-auto h-9 w-9 text-neutral-600" />

                            <h3 className="mt-4 font-semibold">
                                No requests found
                            </h3>

                            <p className="mt-2 text-sm text-neutral-500">
                                {requests.length === 0
                                    ? "New customer requests will appear here."
                                    : "No requests match these filters. Try changing your filters."}
                            </p>
                        </div>
                    )}

                    {/* Individual request cards */}
                    {visible.length > 0 && (
                        <ul className="space-y-3">
                            {visible.map((request) => {
                                const active = request.id === selectedId;

                                return (
                                    <li
                                        key={request.id}
                                        className={`overflow-hidden rounded-2xl border transition-all duration-200 ${
                                            active
                                                ? "border-white bg-neutral-900 shadow-lg shadow-white/5"
                                                : "border-neutral-800 bg-neutral-950 hover:border-neutral-600 hover:bg-neutral-900"
                                        }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                selectRequest(request)
                                            }
                                            className="flex w-full items-center gap-3 p-4 text-left sm:gap-4 sm:p-5"
                                        >
                                            <span
                                                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border sm:h-12 sm:w-12 ${
                                                    active
                                                        ? "border-white bg-white text-black"
                                                        : "border-neutral-700 bg-neutral-900 text-white"
                                                }`}
                                            >
                                                <TypeIcon
                                                    type={request.request_type}
                                                />
                                            </span>

                                            <div className="min-w-0 flex-1">
                                                <p className="truncate text-base font-semibold text-white sm:text-lg">
                                                    Table{" "}
                                                    {request.table_no ??
                                                        request.table_id}

                                                    <span className="ml-2 text-sm font-normal text-neutral-400">
                                                        {typeLabels[
                                                            request.request_type
                                                        ]}
                                                    </span>
                                                </p>

                                                <p className="mt-1 truncate text-sm text-neutral-400">
                                                    {request.details ||
                                                        `${typeLabels[request.request_type]} requested`}
                                                </p>
                                            </div>

                                            <div className="flex shrink-0 flex-col items-end gap-2">
                                                <StatusBadge
                                                    status={request.status}
                                                />

                                                <span className="text-xs text-neutral-500">
                                                    {getRelativeTime(
                                                        request.created_at
                                                    )}
                                                </span>
                                            </div>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    )}
                </section>

                {/* Request details */}
                <aside className="min-w-0 lg:col-span-2">
                    <div className="rounded-2xl border border-neutral-800 bg-neutral-950 lg:sticky lg:top-6">

                        {selected ? (
                            <>
                                {/* Request information */}
                                <div className="border-b border-neutral-800 p-5 sm:p-6">

                                    <div className="flex items-start justify-between gap-3">
                                        <p className="text-sm text-neutral-400">
                                            Request #{selected.id}
                                        </p>

                                        <StatusBadge status={selected.status} />
                                    </div>

                                    <div className="mt-5 flex items-center gap-4">
                                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-neutral-700 bg-neutral-900">
                                            <TypeIcon
                                                type={selected.request_type}
                                            />
                                        </span>

                                        <div className="min-w-0">
                                            <h2 className="text-2xl font-bold leading-tight sm:text-3xl">
                                                Table{" "}
                                                {selected.table_no ??
                                                    selected.table_id}
                                            </h2>

                                            <p className="mt-1 text-sm text-neutral-400">
                                                {typeLabels[
                                                    selected.request_type
                                                ]}{" "}
                                                request
                                            </p>
                                        </div>
                                    </div>

                                    <div className="mt-6">
                                        <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                            Customer request
                                        </p>

                                        <p className="rounded-xl border border-neutral-800 bg-black p-4 text-sm leading-relaxed text-neutral-200">
                                            {selected.details ||
                                                `${typeLabels[selected.request_type]} requested by customer.`}
                                        </p>
                                    </div>

                                    {/* Request metadata */}
                                    <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">

                                        <div className="rounded-xl border border-neutral-800 bg-black p-3">
                                            <dt className="text-xs text-neutral-500">
                                                Requested
                                            </dt>

                                            <dd className="mt-1 font-medium text-white">
                                                {formatTime(
                                                    selected.created_at
                                                )}
                                            </dd>
                                        </div>

                                        <div className="rounded-xl border border-neutral-800 bg-black p-3">
                                            <dt className="text-xs text-neutral-500">
                                                Time ago
                                            </dt>

                                            <dd className="mt-1 font-medium text-white">
                                                {getRelativeTime(
                                                    selected.created_at
                                                )}
                                            </dd>
                                        </div>

                                        <div className="col-span-2 rounded-xl border border-neutral-800 bg-black p-3">
                                            <dt className="text-xs text-neutral-500">
                                                Session ID
                                            </dt>

                                            <dd className="mt-1 break-all font-medium text-neutral-300">
                                                {selected.session_id}
                                            </dd>
                                        </div>
                                    </dl>
                                </div>

                                {/* Update status */}
                                <div className="p-5 sm:p-6">
                                    <fieldset>
                                        <legend className="mb-4 text-sm font-semibold">
                                            Update request status
                                        </legend>

                                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                                            {UPDATABLE_STATUSES.map(
                                                (status) => {
                                                    const isSelected =
                                                        draftStatus === status;

                                                    const style =
                                                        statusButtonStyle[
                                                            status
                                                        ];

                                                    return (
                                                        <label
                                                            key={status}
                                                            className={`cursor-pointer rounded-xl border px-3 py-3 text-center text-sm font-semibold transition-all duration-200 ${
                                                                isSelected
                                                                    ? style.selected
                                                                    : style.normal
                                                            }`}
                                                        >
                                                            <input
                                                                type="radio"
                                                                name="request-status"
                                                                value={status}
                                                                checked={
                                                                    isSelected
                                                                }
                                                                onChange={() => {
                                                                    setDraftStatus(
                                                                        status
                                                                    );
                                                                    setSaved(
                                                                        false
                                                                    );
                                                                    setActionError(
                                                                        ""
                                                                    );
                                                                }}
                                                                className="sr-only"
                                                            />

                                                            {statusLabels[
                                                                status
                                                            ]}
                                                        </label>
                                                    );
                                                }
                                            )}
                                        </div>
                                    </fieldset>

                                    {/* Save button */}
                                    <button
                                        type="button"
                                        onClick={saveStatus}
                                        disabled={
                                            saving ||
                                            draftStatus === selected.status ||
                                            draftStatus === "pending"
                                        }
                                        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-green-500 bg-green-500 px-4 py-3.5 text-sm font-bold text-black transition-all duration-200 hover:border-green-400 hover:bg-green-400 disabled:cursor-not-allowed disabled:border-neutral-700 disabled:bg-neutral-800 disabled:text-neutral-500"
                                    >
                                        {saving ? (
                                            <>
                                                <Loader2 className="h-4 w-4 animate-spin" />
                                                Updating...
                                            </>
                                        ) : (
                                            <>
                                                <CheckCircle2 className="h-4 w-4" />
                                                Save status
                                            </>
                                        )}
                                    </button>

                                    {/* Success message */}
                                    {saved && (
                                        <p
                                            role="status"
                                            className="mt-3 flex items-center justify-center gap-2 text-sm text-green-400"
                                        >
                                            <CheckCircle2 className="h-4 w-4" />
                                            Status updated successfully.
                                        </p>
                                    )}

                                    {/* Error message */}
                                    {actionError && (
                                        <p className="mt-3 text-center text-sm text-red-400">
                                            {actionError}
                                        </p>
                                    )}

                                    <p className="mt-4 flex items-center justify-center gap-2 text-xs text-neutral-500">
                                        <Clock className="h-3.5 w-3.5" />
                                        Changes are saved to the server.
                                    </p>
                                </div>
                            </>
                        ) : (
                            <div className="px-6 py-16 text-center text-sm text-neutral-400">
                                <Bell className="mx-auto mb-4 h-8 w-8 text-neutral-600" />

                                Select a request to see the table details
                                and update its status.
                            </div>
                        )}
                    </div>
                </aside>
            </main>
        </div>
    );
}
