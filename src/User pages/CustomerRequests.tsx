import { useState } from "react";

type RequestType = "Bill" | "Water" | "Condiments";
type Status = "Pending" | "On the way" | "Done" | "Cancelled";

interface TableRequest {
    id: string;
    table: string;
    guests: number;
    type: RequestType;
    details: string;
    time: string;
    waiter: string;
    status: Status;
}

const TYPES: RequestType[] = ["Bill", "Water", "Condiments"];
const STATUSES: Status[] = ["Pending", "On the way", "Done", "Cancelled"];

// Design only: static placeholder data, no API calls.
const MOCK_REQUESTS: TableRequest[] = [
    {
        id: "R-218",
        table: "Table 7",
        guests: 4,
        type: "Bill",
        details: "Split the bill equally between 4 guests. Pay by card.",
        time: "2 min ago",
        waiter: "Sanjay",
        status: "Pending",
    },
    {
        id: "R-217",
        table: "Table 3",
        guests: 2,
        type: "Water",
        details: "2 bottles of still water, 1 jug of chilled water.",
        time: "4 min ago",
        waiter: "Meera",
        status: "On the way",
    },
    {
        id: "R-216",
        table: "Table 12",
        guests: 6,
        type: "Condiments",
        details: "Extra ketchup, chilli flakes and 2 sets of cutlery.",
        time: "7 min ago",
        waiter: "Sanjay",
        status: "Pending",
    },
    {
        id: "R-215",
        table: "Table 5",
        guests: 3,
        type: "Water",
        details: "Refill 3 glasses of water.",
        time: "11 min ago",
        waiter: "Meera",
        status: "Done",
    },
    {
        id: "R-214",
        table: "Table 9",
        guests: 2,
        type: "Bill",
        details: "Bill with extra GST copy.",
        time: "15 min ago",
        waiter: "Arjun",
        status: "Cancelled",
    },
];

const statusStyle: Record<Status, string> = {
    Pending: "border-white text-white bg-black",
    "On the way": "border-white text-black bg-white",
    Done: "border-neutral-500 text-neutral-400 bg-neutral-900",
    Cancelled: "border-neutral-600 text-neutral-500 bg-black line-through",
};

function StatusBadge({ status }: { status: Status }) {
    return (
        <span
            className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${statusStyle[status]}`}
        >
            {status}
        </span>
    );
}

function TypeIcon({ type }: { type: RequestType }) {
    const common = {
        className: "h-5 w-5",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.6,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        viewBox: "0 0 24 24",
        "aria-hidden": true,
    };
    if (type === "Bill")
        return (
            <svg {...common}>
                <path d="M6 3h12v18l-3-2-3 2-3-2-3 2V3z" />
                <path d="M9 8h6M9 12h6" />
            </svg>
        );
    if (type === "Water")
        return (
            <svg {...common}>
                <path d="M12 3s6 6.2 6 10.5A6 6 0 0 1 6 13.5C6 9.2 12 3 12 3z" />
            </svg>
        );
    return (
        <svg {...common}>
            <path d="M10 3h4v3h-4zM9 6h6l1 4v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10l1-4z" />
            <path d="M8 13h8" />
        </svg>
    );
}

export default function CustomerRequests() {
    const [requests, setRequests] = useState<TableRequest[]>(MOCK_REQUESTS);
    const [selectedId, setSelectedId] = useState<string>(MOCK_REQUESTS[0].id);
    const [statusFilter, setStatusFilter] = useState<Status | "All">("All");
    const [typeFilter, setTypeFilter] = useState<RequestType | "All">("All");
    const [draftStatus, setDraftStatus] = useState<Status>(
        MOCK_REQUESTS[0].status
    );
    const [saved, setSaved] = useState(false);

    const visible = requests.filter(
        (r) =>
            (statusFilter === "All" || r.status === statusFilter) &&
            (typeFilter === "All" || r.type === typeFilter)
    );
    const selected = requests.find((r) => r.id === selectedId) ?? null;

    const select = (r: TableRequest) => {
        setSelectedId(r.id);
        setDraftStatus(r.status);
        setSaved(false);
    };

    const save = () => {
        if (!selected) return;
        setRequests((prev) =>
            prev.map((r) => (r.id === selected.id ? { ...r, status: draftStatus } : r))
        );
        setSaved(true);
    };

    const count = (s: Status) => requests.filter((r) => r.status === s).length;

    return (
        <div className="min-h-screen bg-black text-white">
            {/* Header */}
            <header className="border-b-2 border-white">
                <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 md:flex-row md:items-end md:justify-between">
                    <div>
                        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                            Table requests
                        </h1>
                        <p className="mt-2 max-w-md text-sm text-neutral-400">
                            See what guests are asking for at their tables and update each
                            request as your team serves it.
                        </p>
                    </div>

                    <dl className="grid grid-cols-4 divide-x divide-white border border-white">
                        {STATUSES.map((s) => (
                            <div key={s} className="px-4 py-3 text-center">
                                <dd className="text-2xl font-bold leading-none">{count(s)}</dd>
                                <dt className="mt-1 text-xs text-neutral-400">{s}</dt>
                            </div>
                        ))}
                    </dl>
                </div>
            </header>

            <main className="mx-auto grid max-w-6xl gap-8 px-6 py-8 lg:grid-cols-5">
                {/* List */}
                <section className="lg:col-span-3">
                    {/* Filters */}
                    <div className="mb-4 space-y-3">
                        <div className="flex flex-wrap gap-2">
                            {(["All", ...TYPES] as const).map((t) => (
                                <button
                                    key={t}
                                    onClick={() => setTypeFilter(t)}
                                    className={`rounded-full border border-white px-4 py-1.5 text-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${typeFilter === t
                                            ? "bg-white text-black"
                                            : "bg-black text-white hover:bg-neutral-900"
                                        }`}
                                >
                                    {t === "All" ? "All requests" : t}
                                </button>
                            ))}
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {(["All", ...STATUSES] as const).map((s) => (
                                <button
                                    key={s}
                                    onClick={() => setStatusFilter(s)}
                                    className={`rounded-full border px-3 py-1 text-xs transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black ${statusFilter === s
                                            ? "border-white bg-neutral-800 text-white"
                                            : "border-neutral-600 text-neutral-400 hover:border-white hover:text-white"
                                        }`}
                                >
                                    {s === "All" ? "Any status" : s}
                                </button>
                            ))}
                        </div>
                    </div>

                    <ul className="border border-white">
                        {visible.length === 0 && (
                            <li className="px-6 py-12 text-center text-sm text-neutral-400">
                                No requests match these filters. Change a filter to see more.
                            </li>
                        )}
                        {visible.map((r) => {
                            const active = r.id === selectedId;
                            return (
                                <li key={r.id} className="border-b border-white last:border-b-0">
                                    <button
                                        onClick={() => select(r)}
                                        className={`flex w-full items-center gap-4 px-5 py-4 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white ${active ? "bg-white text-black" : "bg-black hover:bg-neutral-900"
                                            }`}
                                    >
                                        <span
                                            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border ${active ? "border-black" : "border-white"
                                                }`}
                                        >
                                            <TypeIcon type={r.type} />
                                        </span>

                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-lg font-semibold">
                                                {r.table}
                                                <span
                                                    className={`ml-2 text-sm font-normal ${active ? "text-neutral-600" : "text-neutral-400"
                                                        }`}
                                                >
                                                    {r.type}
                                                </span>
                                            </p>
                                            <p
                                                className={`mt-0.5 truncate text-sm ${active ? "text-neutral-600" : "text-neutral-400"
                                                    }`}
                                            >
                                                {r.details}
                                            </p>
                                        </div>

                                        <div className="flex shrink-0 flex-col items-end gap-2">
                                            <span
                                                className={`rounded-full border px-3 py-1 text-xs font-medium ${active ? "border-black text-black" : statusStyle[r.status]
                                                    }`}
                                            >
                                                {r.status}
                                            </span>
                                            <span
                                                className={`text-xs ${active ? "text-neutral-600" : "text-neutral-500"
                                                    }`}
                                            >
                                                {r.time}
                                            </span>
                                        </div>
                                    </button>
                                </li>
                            );
                        })}
                    </ul>
                </section>

                {/* Detail / update panel */}
                <aside className="lg:col-span-2">
                    <div className="sticky top-6 border-2 border-white">
                        {selected ? (
                            <>
                                <div className="border-b border-white p-6">
                                    <div className="flex items-start justify-between gap-3">
                                        <p className="text-sm text-neutral-400">{selected.id}</p>
                                        <StatusBadge status={selected.status} />
                                    </div>

                                    <div className="mt-4 flex items-center gap-4">
                                        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white">
                                            <TypeIcon type={selected.type} />
                                        </span>
                                        <div>
                                            <h2 className="text-3xl font-bold leading-tight">
                                                {selected.table}
                                            </h2>
                                            <p className="text-sm text-neutral-400">
                                                {selected.type} request · {selected.guests} guests
                                            </p>
                                        </div>
                                    </div>

                                    <p className="mt-5 text-sm leading-relaxed">
                                        {selected.details}
                                    </p>

                                    <dl className="mt-5 grid grid-cols-2 gap-px border border-white bg-white text-sm">
                                        <div className="bg-black p-3">
                                            <dt className="text-xs text-neutral-400">Requested</dt>
                                            <dd className="mt-0.5 font-medium">{selected.time}</dd>
                                        </div>
                                        <div className="bg-black p-3">
                                            <dt className="text-xs text-neutral-400">Waiter</dt>
                                            <dd className="mt-0.5 font-medium">{selected.waiter}</dd>
                                        </div>
                                    </dl>
                                </div>

                                <div className="p-6">
                                    <fieldset>
                                        <legend className="mb-3 text-sm font-semibold">
                                            Update status
                                        </legend>
                                        <div className="grid grid-cols-2 gap-2">
                                            {STATUSES.map((s) => (
                                                <label
                                                    key={s}
                                                    className={`cursor-pointer border border-white px-3 py-2.5 text-center text-sm transition focus-within:ring-2 focus-within:ring-white focus-within:ring-offset-2 focus-within:ring-offset-black ${draftStatus === s
                                                            ? "bg-white text-black"
                                                            : "bg-black hover:bg-neutral-900"
                                                        }`}
                                                >
                                                    <input
                                                        type="radio"
                                                        name="status"
                                                        value={s}
                                                        checked={draftStatus === s}
                                                        onChange={() => {
                                                            setDraftStatus(s);
                                                            setSaved(false);
                                                        }}
                                                        className="sr-only"
                                                    />
                                                    {s}
                                                </label>
                                            ))}
                                        </div>
                                    </fieldset>

                                    <button
                                        onClick={save}
                                        disabled={draftStatus === selected.status && !saved}
                                        className="mt-5 w-full border border-white bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-black hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:border-neutral-700 disabled:bg-neutral-800 disabled:text-neutral-500 disabled:hover:bg-neutral-800 disabled:hover:text-neutral-500"
                                    >
                                        Save status
                                    </button>

                                    <p
                                        role="status"
                                        className={`mt-3 text-center text-sm ${saved ? "text-white" : "invisible"
                                            }`}
                                    >
                                        Status saved.
                                    </p>
                                </div>
                            </>
                        ) : (
                            <div className="px-6 py-16 text-center text-sm text-neutral-400">
                                Select a request to see the table’s details and update its
                                status.
                            </div>
                        )}
                    </div>
                </aside>
            </main>
        </div>
    );
}