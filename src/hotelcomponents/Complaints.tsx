import { useState } from "react";
import { Search, CheckCircle2, Clock, AlertCircle, MapPin, Receipt, Send } from "lucide-react";

export default function Complaints() {
    const [statusFilter, setStatusFilter] = useState("All");
    const [searchQuery, setSearchQuery] = useState("");
    const [replyText, setReplyText] = useState("");
    const [activeReplyId, setActiveReplyId] = useState<string | null>("CMP-1042");

    const orange = "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/30";
    const card = "rounded-3xl border border-white/10 bg-white/5 p-4 sm:p-5";
    const pill = "shrink-0 rounded-full border px-4 py-2 text-sm font-medium";
    const pillOn = "border-orange-500 bg-orange-500 text-white";
    const pillOff = "border-white/10 bg-white/5 text-neutral-300";
    const avatar = "flex size-10 shrink-0 items-center justify-center rounded-full font-semibold";
    const badge = "rounded-full px-2.5 py-0.5 text-xs font-semibold";
    const tag = "rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-neutral-300";
    const meta = "mt-1 flex flex-wrap items-center gap-3 text-xs text-neutral-400";
    const replyBtn = "flex-1 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-xs font-semibold hover:bg-white/10 sm:flex-none";
    const resolveBtn = `flex-1 rounded-xl px-3.5 py-2 text-xs font-semibold sm:flex-none ${orange}`;
    const replyBox = "mt-4 flex flex-col gap-2 sm:flex-row";
    const input = "flex-1 rounded-xl border border-white/10 bg-neutral-900 px-3 py-2.5 text-sm placeholder:text-neutral-500 focus:border-orange-500 focus:outline-hidden";
    const sendBtn = `inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-semibold ${orange}`;
    const body = "mt-3.5 text-sm leading-relaxed text-neutral-300";

    return (
        <div className="min-h-screen bg-neutral-950 text-white">
            <div className="mx-auto max-w-6xl space-y-5 p-4 sm:p-7">
                <header>
                    <h1 className="text-3xl font-extrabold">Customer Complaints</h1>
                    <p className="text-sm text-neutral-400">Track, respond to, and resolve customer issues across your branches.</p>
                </header>

                <section className="grid gap-3 sm:grid-cols-3">
                    <div className={card}>
                        <p className="flex items-center justify-between text-sm text-neutral-400">Open Complaints <AlertCircle className="size-5 text-rose-400" /></p>
                        <p className="mt-1 text-3xl font-bold">04</p>
                        <p className="text-xs text-rose-400">2 require urgent reply</p>
                    </div>
                    <div className={card}>
                        <p className="flex items-center justify-between text-sm text-neutral-400">In Progress <Clock className="size-5 text-amber-400" /></p>
                        <p className="mt-1 text-3xl font-bold">03</p>
                        <p className="text-xs text-neutral-400">Assigned to branch managers</p>
                    </div>
                    <div className={card}>
                        <p className="flex items-center justify-between text-sm text-neutral-400">Resolved This Week <CheckCircle2 className="size-5 text-emerald-400" /></p>
                        <p className="mt-1 text-3xl font-bold">19</p>
                        <p className="text-xs text-emerald-400">Avg. resolution: 35 mins</p>
                    </div>
                </section>

                <div className="relative">
                    <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-neutral-500" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search order ID or customer..."
                        className="w-full rounded-2xl border border-white/10 bg-white/5 py-3 pr-4 pl-11 text-sm placeholder:text-neutral-500 focus:border-orange-500 focus:outline-hidden"
                    />
                </div>

                <div className="flex gap-2 overflow-x-auto pb-1">
                    <button type="button" onClick={() => setStatusFilter("All")} className={`${pill} ${statusFilter === "All" ? pillOn : pillOff}`}>All (4)</button>
                    <button type="button" onClick={() => setStatusFilter("Open")} className={`${pill} ${statusFilter === "Open" ? pillOn : pillOff}`}>Open</button>
                    <button type="button" onClick={() => setStatusFilter("In Progress")} className={`${pill} ${statusFilter === "In Progress" ? pillOn : pillOff}`}>In Progress</button>
                    <button type="button" onClick={() => setStatusFilter("Resolved")} className={`${pill} ${statusFilter === "Resolved" ? pillOn : pillOff}`}>Resolved</button>
                </div>

                <div className="space-y-4">
                    {/* Complaint 1 - Open */}
                    <div className={card}>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                                <div className={`${avatar} bg-rose-500/15 text-rose-400`}>AR</div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-semibold">Arjun Ramesh</h3>
                                        <span className={`${badge} bg-rose-500/15 text-rose-400`}>Open</span>
                                        <span className={tag}>Missing Item</span>
                                    </div>
                                    <div className={meta}>
                                        <span className="flex items-center gap-1"><Receipt className="size-3.5" />Order #ORD-8941</span>
                                        <span className="flex items-center gap-1"><MapPin className="size-3.5" />Thrissur Main Branch</span>
                                        <span>18 mins ago</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex w-full gap-2 sm:w-auto">
                                <button type="button" onClick={() => setActiveReplyId(activeReplyId === "CMP-1042" ? null : "CMP-1042")} className={replyBtn}>Reply</button>
                                <button type="button" className={resolveBtn}>Mark Resolved</button>
                            </div>
                        </div>
                        <p className={body}>
                            Ordered two portions of Malabar Chicken Dum Biryani and Butter Garlic Naan, but the naan packet was missing from the delivery bag. Please arrange a refund or replacement.
                        </p>
                        {activeReplyId === "CMP-1042" && (
                            <div className={replyBox}>
                                <input type="text" value={replyText} onChange={(e) => setReplyText(e.target.value)} placeholder="Write a response to Arjun Ramesh..." className={input} />
                                <button type="button" className={sendBtn}><Send className="size-4" />Send Reply</button>
                            </div>
                        )}
                    </div>

                    {/* Complaint 2 - In Progress */}
                    <div className={card}>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                                <div className={`${avatar} bg-amber-500/15 text-amber-400`}>SN</div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-semibold">Sneha Nair</h3>
                                        <span className={`${badge} bg-amber-500/15 text-amber-400`}>In Progress</span>
                                        <span className={tag}>Delayed Delivery</span>
                                    </div>
                                    <div className={meta}>
                                        <span className="flex items-center gap-1"><Receipt className="size-3.5" />Order #ORD-8934</span>
                                        <span className="flex items-center gap-1"><MapPin className="size-3.5" />MG Road Branch</span>
                                        <span>1 hour ago</span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex w-full gap-2 sm:w-auto">
                                <button type="button" onClick={() => setActiveReplyId(activeReplyId === "CMP-1041" ? null : "CMP-1041")} className={replyBtn}>Reply</button>
                                <button type="button" className={resolveBtn}>Mark Resolved</button>
                            </div>
                        </div>
                        <p className={body}>
                            The order arrived 40 minutes past the estimated delivery window and the Paneer Tikka Masala had cooled down completely.
                        </p>
                        {activeReplyId === "CMP-1041" && (
                            <div className={replyBox}>
                                <input type="text" placeholder="Write a response to Sneha Nair..." className={input} />
                                <button type="button" className={sendBtn}><Send className="size-4" />Send Reply</button>
                            </div>
                        )}
                    </div>

                    {/* Complaint 3 - Resolved */}
                    <div className={card}>
                        <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="flex items-start gap-3">
                                <div className={`${avatar} bg-emerald-500/15 text-emerald-400`}>MK</div>
                                <div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <h3 className="font-semibold">Muhammed Kunju</h3>
                                        <span className={`${badge} bg-emerald-500/15 text-emerald-400`}>Resolved</span>
                                        <span className={tag}>Billing Issue</span>
                                    </div>
                                    <div className={meta}>
                                        <span className="flex items-center gap-1"><Receipt className="size-3.5" />Order #ORD-8912</span>
                                        <span className="flex items-center gap-1"><MapPin className="size-3.5" />Thrissur Main Branch</span>
                                        <span>Yesterday</span>
                                    </div>
                                </div>
                            </div>
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-400">
                                <CheckCircle2 className="size-4" />
                                Voucher Issued (₹150)
                            </span>
                        </div>
                        <p className={body}>Charged twice for an add-on dessert during UPI checkout at table 6.</p>
                        <div className="mt-3.5 rounded-2xl border border-orange-500/20 bg-orange-500/10 px-3.5 py-2.5 text-xs text-neutral-200">
                            <span className="font-semibold text-orange-400">Owner Reply: </span>
                            Apologies for the duplicate charge, Muhammed. We have refunded ₹150 and added a complimentary dessert voucher for your next visit.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}