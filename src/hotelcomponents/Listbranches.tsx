import { useState } from "react";
import {
    MapPin,
    Phone,
    Clock,
    Users,
    Plus,
    Search,
    Star,
    Store,
    MoreVertical,
    CheckCircle2,
    XCircle,
} from "lucide-react";

export default function Listbranches() {
    const [statusFilter, setStatusFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");

    const pillBase =
        "rounded-full border px-4 py-1.5 text-sm font-medium transition";
    const pillActive =
        "border-emerald-600 bg-emerald-600 text-white shadow-xs";
    const pillIdle =
        "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50";

    const cardClass =
        "group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md";

    return (
        <div className="p-5 sm:p-7">
            {/* Page Header */}
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                        Restaurant Branches
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage outlet locations, operating hours, managers, and branch availability.
                    </p>
                </div>

                <button
                    type="button"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-700"
                >
                    <Plus className="h-4 w-4" />
                    <span>Add Branch</span>
                </button>
            </div>

            {/* Summary Strip */}
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">Total Branches</span>
                        <span className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                            <Store className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-slate-900">04</p>
                    <p className="mt-1 text-xs text-slate-500">Across Kerala</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">Active Outlets</span>
                        <span className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                            <CheckCircle2 className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-slate-900">03</p>
                    <p className="mt-1 text-xs text-emerald-600">Accepting dine-in &amp; online orders</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">Temporarily Closed</span>
                        <span className="rounded-lg bg-rose-50 p-2 text-rose-600">
                            <XCircle className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-slate-900">01</p>
                    <p className="mt-1 text-xs text-rose-600">Kitchen maintenance</p>
                </div>
            </div>

            {/* Filter & Search Bar */}
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setStatusFilter("All")}
                        className={`${pillBase} ${statusFilter === "All" ? pillActive : pillIdle}`}
                    >
                        All (4)
                    </button>
                    <button
                        type="button"
                        onClick={() => setStatusFilter("Open")}
                        className={`${pillBase} ${statusFilter === "Open" ? pillActive : pillIdle}`}
                    >
                        Open
                    </button>
                    <button
                        type="button"
                        onClick={() => setStatusFilter("Closed")}
                        className={`${pillBase} ${statusFilter === "Closed" ? pillActive : pillIdle}`}
                    >
                        Closed
                    </button>
                </div>

                <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search branch or city..."
                        className="w-full rounded-full border border-slate-200 bg-white py-2 pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-hidden"
                    />
                </div>
            </div>

            {/* Branches Grid */}
            <div className="grid gap-5 md:grid-cols-2">
                {/* Branch 1 */}
                <div className={cardClass}>
                    <div>
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 font-bold text-emerald-700">
                                    GH
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-base font-bold text-slate-900">
                                            Grand Horizon — Thrissur Main
                                        </h3>
                                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                                            Open
                                        </span>
                                    </div>
                                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                                        Swaraj Round North, Thrissur, Kerala
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                aria-label="Branch options"
                            >
                                <MoreVertical className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
                            <div className="flex items-center gap-2 text-slate-600">
                                <Clock className="h-4 w-4 text-emerald-600" />
                                <span>11:00 AM – 11:00 PM</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Phone className="h-4 w-4 text-emerald-600" />
                                <span>+91 98470 11223</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Users className="h-4 w-4 text-emerald-600" />
                                <span>Manager: Vivek Menon</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                <span>4.7 (64 reviews)</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                        <span className="text-xs font-medium text-slate-500">
                            Seating: <strong className="text-slate-800">84 seats</strong> • 18 staff
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Edit
                            </button>
                            <button
                                type="button"
                                className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                            >
                                Manage
                            </button>
                        </div>
                    </div>
                </div>

                {/* Branch 2 */}
                <div className={cardClass}>
                    <div>
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 font-bold text-emerald-700">
                                    GH
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-base font-bold text-slate-900">
                                            Grand Horizon — Kochi MG Road
                                        </h3>
                                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                                            Open
                                        </span>
                                    </div>
                                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                                        Near Padma Junction, MG Road, Ernakulam
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                aria-label="Branch options"
                            >
                                <MoreVertical className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
                            <div className="flex items-center gap-2 text-slate-600">
                                <Clock className="h-4 w-4 text-emerald-600" />
                                <span>11:30 AM – 11:30 PM</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Phone className="h-4 w-4 text-emerald-600" />
                                <span>+91 98470 44556</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Users className="h-4 w-4 text-emerald-600" />
                                <span>Manager: Anjali Krishnan</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                <span>4.6 (42 reviews)</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                        <span className="text-xs font-medium text-slate-500">
                            Seating: <strong className="text-slate-800">110 seats</strong> • 24 staff
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Edit
                            </button>
                            <button
                                type="button"
                                className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                            >
                                Manage
                            </button>
                        </div>
                    </div>
                </div>

                {/* Branch 3 */}
                <div className={cardClass}>
                    <div>
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 font-bold text-emerald-700">
                                    GH
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-base font-bold text-slate-900">
                                            Grand Horizon — Calicut Beach
                                        </h3>
                                        <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                                            Open
                                        </span>
                                    </div>
                                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                                        Beach Road, Vellayil, Kozhikode
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                aria-label="Branch options"
                            >
                                <MoreVertical className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
                            <div className="flex items-center gap-2 text-slate-600">
                                <Clock className="h-4 w-4 text-emerald-600" />
                                <span>12:00 PM – 11:00 PM</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Phone className="h-4 w-4 text-emerald-600" />
                                <span>+91 98470 77889</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Users className="h-4 w-4 text-emerald-600" />
                                <span>Manager: Farhan Siddique</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                <span>4.5 (22 reviews)</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                        <span className="text-xs font-medium text-slate-500">
                            Seating: <strong className="text-slate-800">72 seats</strong> • 15 staff
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Edit
                            </button>
                            <button
                                type="button"
                                className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-100"
                            >
                                Manage
                            </button>
                        </div>
                    </div>
                </div>

                {/* Branch 4 - Closed */}
                <div className={cardClass}>
                    <div>
                        <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 font-bold text-slate-600">
                                    GH
                                </div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="text-base font-bold text-slate-900">
                                            Grand Horizon — Palakkad Town
                                        </h3>
                                        <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                                            Closed
                                        </span>
                                    </div>
                                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                                        Sultanpet Junction, Palakkad, Kerala
                                    </p>
                                </div>
                            </div>

                            <button
                                type="button"
                                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                                aria-label="Branch options"
                            >
                                <MoreVertical className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3.5 text-xs">
                            <div className="flex items-center gap-2 text-slate-600">
                                <Clock className="h-4 w-4 text-slate-400" />
                                <span>Reopens Tomorrow, 11 AM</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Phone className="h-4 w-4 text-slate-400" />
                                <span>+91 98470 99001</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Users className="h-4 w-4 text-slate-400" />
                                <span>Manager: Deepa Varma</span>
                            </div>
                            <div className="flex items-center gap-2 text-slate-600">
                                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                <span>4.4 (18 reviews)</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
                        <span className="text-xs font-medium text-slate-500">
                            Seating: <strong className="text-slate-800">60 seats</strong> • 12 staff
                        </span>
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Edit
                            </button>
                            <button
                                type="button"
                                className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                            >
                                Reopen
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}