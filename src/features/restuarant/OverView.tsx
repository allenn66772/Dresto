import { useState } from "react";
import {
    IndianRupee,
    ShoppingBag,
    Star,
    MessageSquareWarning,
    TrendingUp,
    ArrowUpRight,
    Store,
    UtensilsCrossed,
    Clock,
    CheckCircle2,
} from "lucide-react";

export default function OverView() {
    const [range, setRange] = useState("Today");

    const pillBase =
        "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition sm:text-sm";
    const pillActive =
        "border-emerald-600 bg-emerald-600 text-white shadow-xs";
    const pillIdle =
        "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50";

    return (
        <div className="p-5 sm:p-7">
            {/* Header & Date Range Selector */}
            <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-xl font-bold text-slate-900 sm:text-2xl">
                        Restaurant Overview
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Performance summary across all active outlets, orders, and customer feedback.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setRange("Today")}
                        className={`${pillBase} ${range === "Today" ? pillActive : pillIdle}`}
                    >
                        Today
                    </button>
                    <button
                        type="button"
                        onClick={() => setRange("This Week")}
                        className={`${pillBase} ${range === "This Week" ? pillActive : pillIdle}`}
                    >
                        This Week
                    </button>
                    <button
                        type="button"
                        onClick={() => setRange("This Month")}
                        className={`${pillBase} ${range === "This Month" ? pillActive : pillIdle}`}
                    >
                        This Month
                    </button>
                </div>
            </div>

            {/* Top KPI Grid */}
            <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">Total Revenue</span>
                        <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                            <IndianRupee className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-3 text-2xl font-bold text-slate-900">₹1,48,650</p>
                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                        <TrendingUp className="h-3.5 w-3.5" />
                        +14.2% vs yesterday
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">Orders Completed</span>
                        <span className="rounded-xl bg-emerald-50 p-2.5 text-emerald-600">
                            <ShoppingBag className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-3 text-2xl font-bold text-slate-900">412</p>
                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                        <ArrowUpRight className="h-3.5 w-3.5" />
                        Avg. order value ₹360
                    </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">Average Rating</span>
                        <span className="rounded-xl bg-amber-50 p-2.5 text-amber-500">
                            <Star className="h-4 w-4 fill-amber-400" />
                        </span>
                    </div>
                    <p className="mt-3 text-2xl font-bold text-slate-900">4.6 / 5.0</p>
                    <p className="mt-1.5 text-xs text-slate-500">Based on 128 customer reviews</p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">Open Complaints</span>
                        <span className="rounded-xl bg-rose-50 p-2.5 text-rose-600">
                            <MessageSquareWarning className="h-4 w-4" />
                        </span>
                    </div>
                    <p className="mt-3 text-2xl font-bold text-slate-900">04</p>
                    <p className="mt-1.5 text-xs font-medium text-rose-600">2 awaiting response</p>
                </div>
            </div>

            {/* Middle Section: Branch Performance & Top Dishes */}
            <div className="mb-6 grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
                {/* Branch Performance */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-900">Branch Performance</h2>
                            <p className="text-xs text-slate-500">Revenue and order share by outlet</p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                            <Store className="h-3.5 w-3.5" />
                            3 of 4 Open
                        </span>
                    </div>

                    <div className="space-y-4">
                        <div>
                            <div className="mb-1.5 flex items-center justify-between text-sm">
                                <span className="font-semibold text-slate-800">
                                    Grand Horizon — Thrissur Main
                                </span>
                                <span className="font-bold text-slate-900">₹64,200 (178 orders)</span>
                            </div>
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                                <div className="h-full w-[82%] rounded-full bg-emerald-600" />
                            </div>
                        </div>

                        <div>
                            <div className="mb-1.5 flex items-center justify-between text-sm">
                                <span className="font-semibold text-slate-800">
                                    Grand Horizon — Kochi MG Road
                                </span>
                                <span className="font-bold text-slate-900">₹52,950 (146 orders)</span>
                            </div>
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                                <div className="h-full w-[68%] rounded-full bg-emerald-600" />
                            </div>
                        </div>

                        <div>
                            <div className="mb-1.5 flex items-center justify-between text-sm">
                                <span className="font-semibold text-slate-800">
                                    Grand Horizon — Calicut Beach
                                </span>
                                <span className="font-bold text-slate-900">₹31,500 (88 orders)</span>
                            </div>
                            <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                                <div className="h-full w-[44%] rounded-full bg-emerald-500" />
                            </div>
                        </div>

                        <div className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs text-slate-500">
                            <span className="font-semibold text-slate-700">Palakkad Town</span> is
                            temporarily closed for kitchen maintenance and reopens tomorrow at 11:00 AM.
                        </div>
                    </div>
                </div>

                {/* Top Selling Dishes */}
                <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                    <div className="mb-4 flex items-center justify-between">
                        <div>
                            <h2 className="text-base font-bold text-slate-900">Top Selling Dishes</h2>
                            <p className="text-xs text-slate-500">Most ordered items today</p>
                        </div>
                        <UtensilsCrossed className="h-4 w-4 text-emerald-600" />
                    </div>

                    <ul className="divide-y divide-slate-100">
                        <li className="flex items-center justify-between py-3 first:pt-0">
                            <div className="flex items-center gap-3">
                                <span className="grid size-8 place-items-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-700">
                                    #1
                                </span>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">
                                        Malabar Chicken Dum Biryani
                                    </p>
                                    <p className="text-xs text-slate-500">124 orders • ₹340</p>
                                </div>
                            </div>
                            <span className="text-sm font-bold text-slate-900">₹42,160</span>
                        </li>

                        <li className="flex items-center justify-between py-3">
                            <div className="flex items-center gap-3">
                                <span className="grid size-8 place-items-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-700">
                                    #2
                                </span>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">
                                        Paneer Tikka Masala
                                    </p>
                                    <p className="text-xs text-slate-500">86 orders • ₹290</p>
                                </div>
                            </div>
                            <span className="text-sm font-bold text-slate-900">₹24,940</span>
                        </li>

                        <li className="flex items-center justify-between py-3">
                            <div className="flex items-center gap-3">
                                <span className="grid size-8 place-items-center rounded-lg bg-emerald-50 text-xs font-bold text-emerald-700">
                                    #3
                                </span>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">
                                        Crispy Pepper Prawns
                                    </p>
                                    <p className="text-xs text-slate-500">58 orders • ₹390</p>
                                </div>
                            </div>
                            <span className="text-sm font-bold text-slate-900">₹22,620</span>
                        </li>

                        <li className="flex items-center justify-between py-3 last:pb-0">
                            <div className="flex items-center gap-3">
                                <span className="grid size-8 place-items-center rounded-lg bg-slate-100 text-xs font-bold text-slate-700">
                                    #4
                                </span>
                                <div>
                                    <p className="text-sm font-semibold text-slate-900">
                                        Appam &amp; Vegetable Stew
                                    </p>
                                    <p className="text-xs text-slate-500">71 orders • ₹210</p>
                                </div>
                            </div>
                            <span className="text-sm font-bold text-slate-900">₹14,910</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* Bottom Section: Recent Activity & Alerts */}
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-6">
                <div className="mb-4 flex items-center justify-between">
                    <h2 className="text-base font-bold text-slate-900">Recent Portal Activity</h2>
                    <span className="text-xs font-medium text-slate-500">Live updates</span>
                </div>

                <div className="grid gap-3 md:grid-cols-3">
                    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <span className="mt-0.5 rounded-lg bg-rose-50 p-2 text-rose-600">
                            <Clock className="h-4 w-4" />
                        </span>
                        <div>
                            <p className="text-sm font-semibold text-slate-900">
                                Missing item reported (#ORD-8941)
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Thrissur Main Branch • 18 mins ago
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <span className="mt-0.5 rounded-lg bg-amber-50 p-2 text-amber-500">
                            <Star className="h-4 w-4 fill-amber-400" />
                        </span>
                        <div>
                            <p className="text-sm font-semibold text-slate-900">
                                New 5-star review from Aisha Rahman
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Praised Malabar Chicken Dum Biryani • 2 days ago
                            </p>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                        <span className="mt-0.5 rounded-lg bg-emerald-50 p-2 text-emerald-600">
                            <CheckCircle2 className="h-4 w-4" />
                        </span>
                        <div>
                            <p className="text-sm font-semibold text-slate-900">
                                Complaint #ORD-8912 resolved
                            </p>
                            <p className="mt-0.5 text-xs text-slate-500">
                                Duplicate UPI charge refunded (₹150) • Yesterday
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}