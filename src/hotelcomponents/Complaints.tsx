import { useState } from "react";
import {
    Search,
    MessageSquareWarning,
    CheckCircle2,
    Clock,
    AlertCircle,
    MapPin,
    Receipt,
    Send,
} from "lucide-react";

export default function Complaints() {
    const [statusFilter, setStatusFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [replyText, setReplyText] = useState("");
    const [activeReplyId, setActiveReplyId] = useState<string | null>("CMP-1042");

    const pillBase =
        "rounded-full border px-4 py-1.5 text-sm font-medium transition";
    const pillActive =
        "border-emerald-600 bg-emerald-600 text-white shadow-xs";
    const pillIdle =
        "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50";

    return (
        <div className="p-5 sm:p-7">
            {/* Page Header */}
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                        Customer Complaints
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Track, respond to, and resolve customer issues across your branches.
                    </p>
                </div>

                {/* Search Input */}
                <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search order ID or customer..."
                        className="w-full rounded-full border border-slate-200 bg-white py-2 pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-hidden"
                    />
                </div>
            </div>

            {/* Summary Cards */}
            <div className="mb-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">
                            Open Complaints
                        </span>
                        <span className="rounded-lg bg-rose-50 p-2 text-rose-600">
                            <AlertCircle className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-slate-900">04</p>
                    <p className="mt-1 text-xs text-rose-600">2 require urgent reply</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">
                            In Progress
                        </span>
                        <span className="rounded-lg bg-amber-50 p-2 text-amber-600">
                            <Clock className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-slate-900">03</p>
                    <p className="mt-1 text-xs text-slate-500">Assigned to branch managers</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">
                            Resolved This Week
                        </span>
                        <span className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                            <CheckCircle2 className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-2 text-2xl font-bold text-slate-900">19</p>
                    <p className="mt-1 text-xs text-emerald-600">Avg. resolution: 35 mins</p>
                </div>
            </div>

            {/* Status Filter Pills */}
            <div className="mb-6 flex flex-wrap items-center gap-2">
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
                    onClick={() => setStatusFilter("In Progress")}
                    className={`${pillBase} ${statusFilter === "In Progress" ? pillActive : pillIdle}`}
                >
                    In Progress
                </button>
                <button
                    type="button"
                    onClick={() => setStatusFilter("Resolved")}
                    className={`${pillBase} ${statusFilter === "Resolved" ? pillActive : pillIdle}`}
                >
                    Resolved
                </button>
            </div>

            {/* Complaints List */}
            <div className="space-y-4">
                {/* Complaint Card 1 - Open */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-rose-50 font-semibold text-rose-700">
                                AR
                            </div>
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="text-base font-semibold text-slate-900">
                                        Arjun Ramesh
                                    </h3>
                                    <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700">
                                        Open
                                    </span>
                                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                                        Missing Item
                                    </span>
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                    <span className="flex items-center gap-1">
                                        <Receipt className="h-3.5 w-3.5" />
                                        Order #ORD-8941
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MapPin className="h-3.5 w-3.5" />
                                        Thrissur Main Branch
                                    </span>
                                    <span>18 mins ago</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() =>
                                    setActiveReplyId(activeReplyId === "CMP-1042" ? null : "CMP-1042")
                                }
                                className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Reply
                            </button>
                            <button
                                type="button"
                                className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                            >
                                Mark Resolved
                            </button>
                        </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-700">
                        Ordered two portions of Malabar Chicken Dum Biryani and Butter Garlic
                        Naan, but the naan packet was missing from the delivery bag. Please
                        arrange a refund or replacement.
                    </p>

                    {/* Inline Reply Box */}
                    {activeReplyId === "CMP-1042" && (
                        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:flex-row">
                            <input
                                type="text"
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                placeholder="Write a response to Arjun Ramesh..."
                                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-hidden"
                            />
                            <button
                                type="button"
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
                            >
                                <Send className="h-4 w-4" />
                                <span>Send Reply</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* Complaint Card 2 - In Progress */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-50 font-semibold text-amber-700">
                                SN
                            </div>
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="text-base font-semibold text-slate-900">
                                        Sneha Nair
                                    </h3>
                                    <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-700">
                                        In Progress
                                    </span>
                                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                                        Delayed Delivery
                                    </span>
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                    <span className="flex items-center gap-1">
                                        <Receipt className="h-3.5 w-3.5" />
                                        Order #ORD-8934
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MapPin className="h-3.5 w-3.5" />
                                        MG Road Branch
                                    </span>
                                    <span>1 hour ago</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() =>
                                    setActiveReplyId(activeReplyId === "CMP-1041" ? null : "CMP-1041")
                                }
                                className="rounded-xl border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
                            >
                                Reply
                            </button>
                            <button
                                type="button"
                                className="rounded-xl bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-emerald-700"
                            >
                                Mark Resolved
                            </button>
                        </div>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-700">
                        The order arrived 40 minutes past the estimated delivery window and
                        the Paneer Tikka Masala had cooled down completely.
                    </p>

                    {activeReplyId === "CMP-1041" && (
                        <div className="mt-4 flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:flex-row">
                            <input
                                type="text"
                                placeholder="Write a response to Sneha Nair..."
                                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-hidden"
                            />
                            <button
                                type="button"
                                className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
                            >
                                <Send className="h-4 w-4" />
                                <span>Send Reply</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* Complaint Card 3 - Resolved */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-50 font-semibold text-emerald-700">
                                MK
                            </div>
                            <div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <h3 className="text-base font-semibold text-slate-900">
                                        Muhammed Kunju
                                    </h3>
                                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                                        Resolved
                                    </span>
                                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                                        Billing Issue
                                    </span>
                                </div>
                                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                    <span className="flex items-center gap-1">
                                        <Receipt className="h-3.5 w-3.5" />
                                        Order #ORD-8912
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <MapPin className="h-3.5 w-3.5" />
                                        Thrissur Main Branch
                                    </span>
                                    <span>Yesterday</span>
                                </div>
                            </div>
                        </div>

                        <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                            <CheckCircle2 className="h-4 w-4" />
                            Voucher Issued (₹150)
                        </span>
                    </div>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-700">
                        Charged twice for an add-on dessert during UPI checkout at table 6.
                    </p>

                    <div className="mt-3.5 rounded-xl border border-emerald-100 bg-emerald-50/60 px-3.5 py-2.5 text-xs text-slate-700">
                        <span className="font-semibold text-emerald-800">Owner Reply: </span>
                        Apologies for the duplicate charge, Muhammed. We have refunded ₹150
                        and added a complimentary dessert voucher for your next visit.
                    </div>
                </div>
            </div>
        </div>
    );
}