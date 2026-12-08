import { useEffect, useState, type FormEvent } from "react";
import {
    Armchair,
    CheckCircle2,
    LayoutGrid,
    MapPin,
    Pencil,
    Plus,
    Trash2,
    Users,
    X,
    XCircle,
} from "lucide-react";

import type { RestaurantTable, TableRequest } from "../types/table.types";
import { useTableStore } from "../store/tableStore";
import { useRestaurantStore } from "../features/restuarant/restaurant.store";

/* ------------------------------------------------------------------ */
/*  Glassmorphism tokens (match Sidebar & Overview)                    */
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

const glassGold: React.CSSProperties = {
    background:
        "linear-gradient(135deg, rgba(240,214,160,0.30) 0%, rgba(212,175,106,0.08) 100%)",
    backdropFilter: "blur(14px) saturate(180%)",
    WebkitBackdropFilter: "blur(14px) saturate(180%)",
    border: "1px solid rgba(240,214,160,0.55)",
    boxShadow:
        "0 10px 28px rgba(212,175,106,0.25), inset 0 1px 0 rgba(255,255,255,0.45)",
};

const goldButton: React.CSSProperties = {
    background: "linear-gradient(135deg, #f6e4b4 0%, #d4af6a 55%, #a8843d 100%)",
    boxShadow:
        "0 6px 18px rgba(212,175,106,0.40), inset 0 1px 0 rgba(255,255,255,0.6)",
    border: "1px solid rgba(255,255,255,0.45)",
};

const inputClass =
    "mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none backdrop-blur transition focus:border-[#e0c27f] focus:ring-2 focus:ring-[#d4af6a]/30";

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

const TableManagement = () => {
    // Selected restaurant branch
    const selectedRestaurant = useRestaurantStore(
        (state) => state.selectedRestaurant
    );

    const branchId = selectedRestaurant ? String(selectedRestaurant.id) : "";

    // Display info (API uses restaurant_name / location)
    const branchInfo = selectedRestaurant as
        | { restaurant_name?: string; name?: string; location?: string }
        | null;
    const branchName = branchInfo?.restaurant_name ?? branchInfo?.name ?? "";
    const branchLocation = branchInfo?.location ?? "";

    // Table store
    const {
        tables,
        loading,
        error,
        fetchTables,
        addNewTable,
        editTable,
        removeTable,
        toggleAvailability,
    } = useTableStore();

    // Local component state
    const [showForm, setShowForm] = useState(false);
    const [editingTable, setEditingTable] = useState<RestaurantTable | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<RestaurantTable | null>(null);

    const [tableNo, setTableNo] = useState("");
    const [occupancy, setOccupancy] = useState(4);
    const [formError, setFormError] = useState("");
    const [loadedBranchId, setLoadedBranchId] = useState("");

    // Fetch tables whenever selected branch changes
    useEffect(() => {
        if (!branchId) {
            setLoadedBranchId("");
            return;
        }

        setLoadedBranchId("");

        fetchTables(branchId)
            .then(() => {
                setLoadedBranchId(branchId);
            })
            .catch(() => {
                setLoadedBranchId(branchId);
            });
    }, [branchId, fetchTables]);

    const resetForm = () => {
        setTableNo("");
        setOccupancy(4);
        setEditingTable(null);
        setShowForm(false);
        setFormError("");
    };

    const openAddForm = () => {
        setEditingTable(null);
        setTableNo("");
        setOccupancy(4);
        setFormError("");
        setShowForm(true);
    };

    // Open edit form
    const openEditForm = (table: RestaurantTable) => {
        setEditingTable(table);
        setTableNo(table.table_no);
        setOccupancy(table.occupancy);
        setFormError("");
        setShowForm(true);
    };

    // Add or update table
    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setFormError("");

        if (!tableNo.trim()) {
            setFormError("Table number is required.");
            return;
        }

        if (!Number.isInteger(occupancy) || occupancy <= 0) {
            setFormError("Occupancy must be a positive whole number.");
            return;
        }

        if (!branchId) {
            setFormError("Please select a restaurant branch.");
            return;
        }

        const data: TableRequest = {
            table_no: tableNo.trim(),
            occupancy,
        };

        try {
            if (editingTable) {
                await editTable(branchId, String(editingTable.id), data);
            } else {
                await addNewTable(branchId, data);
            }

            resetForm();
        } catch (err: any) {
            setFormError(err.response?.data?.message || "Something went wrong.");
        }
    };

    // Delete table (confirmed in the in-page dialog)
    const confirmDelete = async () => {
        if (!deleteTarget) return;

        try {
            await removeTable(branchId, String(deleteTarget.id));
        } catch (err) {
            console.error("Delete table failed:", err);
        } finally {
            setDeleteTarget(null);
        }
    };

    // Toggle availability
    const handleToggle = async (tableId: number) => {
        try {
            await toggleAvailability(branchId, String(tableId));
        } catch (err) {
            console.error("Toggle availability failed:", err);
        }
    };

    // No branch selected
    if (!selectedRestaurant) {
        return (
            <div
                className="relative grid min-h-screen place-items-center overflow-hidden p-6"
                style={auroraStyle}
            >
                <div className="rounded-3xl p-8 text-center" style={glassCard}>
                    <span
                        className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl text-[#2a1d08]"
                        style={goldButton}
                    >
                        <Armchair className="h-6 w-6" />
                    </span>
                    <h2 className="text-lg font-bold text-white">No branch selected</h2>
                    <p className="mt-1 max-w-sm text-sm text-white/60">
                        Please select a restaurant branch to manage tables.
                    </p>
                </div>
            </div>
        );
    }

    // Prevent showing previous branch's tables
    const currentBranchLoaded = loadedBranchId === branchId;
    const displayedTables = currentBranchLoaded ? tables : [];

    const availableCount = displayedTables.filter((t) => t.is_available).length;
    const unavailableCount = displayedTables.length - availableCount;
    const totalSeats = displayedTables.reduce((sum, t) => sum + t.occupancy, 0);

    const summary = [
        {
            label: "Total Tables",
            value: displayedTables.length,
            hint: `${totalSeats} seats in total`,
            Icon: LayoutGrid,
            tint: "bg-[#d4af6a]/20 text-[#f0d9a0]",
            valueClass: "text-white",
        },
        {
            label: "Available",
            value: availableCount,
            hint: "Ready for guests",
            Icon: CheckCircle2,
            tint: "bg-emerald-400/20 text-emerald-200",
            valueClass: "text-emerald-200",
        },
        {
            label: "Unavailable",
            value: unavailableCount,
            hint: "Occupied or blocked",
            Icon: XCircle,
            tint: "bg-rose-400/20 text-rose-200",
            valueClass: "text-rose-200",
        },
    ];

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

            <div className="relative space-y-6 p-5 text-white sm:p-7">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold sm:text-2xl">Table Management</h2>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/60">
                            {branchName && (
                                <span className="font-medium text-[#f3e2b8]">{branchName}</span>
                            )}
                            {branchLocation && (
                                <span className="inline-flex items-center gap-1">
                                    <MapPin className="h-3.5 w-3.5" />
                                    {branchLocation}
                                </span>
                            )}
                            {!branchName && !branchLocation && "Manage seating for this branch"}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openAddForm}
                        style={goldButton}
                        className="inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-[#2a1d08] transition hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 active:translate-y-px"
                    >
                        <Plus className="h-4 w-4" strokeWidth={2.5} />
                        Add Table
                    </button>
                </div>

                {/* Summary */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {summary.map(({ label, value, hint, Icon, tint, valueClass }) => (
                        <div key={label} className="rounded-2xl p-5" style={glassCard}>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-white/70">{label}</span>
                                <span className={`rounded-xl p-2.5 ${tint}`}>
                                    <Icon className="h-4 w-4" />
                                </span>
                            </div>
                            <p className={`mt-3 text-3xl font-bold ${valueClass}`}>{value}</p>
                            <p className="mt-1 text-xs text-white/50">{hint}</p>
                        </div>
                    ))}
                </div>

                {/* Fetch error */}
                {error && (
                    <p
                        role="alert"
                        className="rounded-2xl px-4 py-3 text-sm text-rose-100"
                        style={{
                            background: "rgba(244,63,94,0.16)",
                            border: "1px solid rgba(251,113,133,0.40)",
                        }}
                    >
                        {error}
                    </p>
                )}

                {/* Table list */}
                {!currentBranchLoaded ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className="h-44 animate-pulse rounded-2xl"
                                style={glassTile}
                            />
                        ))}
                    </div>
                ) : displayedTables.length === 0 ? (
                    <div
                        className="rounded-3xl border-dashed p-10 text-center"
                        style={{ ...glassTile, border: "1px dashed rgba(255,255,255,0.25)" }}
                    >
                        <span
                            className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl text-[#2a1d08]"
                            style={goldButton}
                        >
                            <Armchair className="h-6 w-6" />
                        </span>
                        <h3 className="text-lg font-semibold">No tables yet</h3>
                        <p className="mt-1 text-sm text-white/60">
                            Add your first table to get started.
                        </p>
                        <button
                            type="button"
                            onClick={openAddForm}
                            className="mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-[#f3e2b8] transition hover:brightness-110"
                            style={glassGold}
                        >
                            <Plus className="h-4 w-4" />
                            Add Table
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {displayedTables.map((table) => (
                            <div
                                key={table.id}
                                className={`rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 ${table.is_available ? "" : "opacity-80"
                                    }`}
                                style={glassCard}
                            >
                                <div className="flex items-start justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <span
                                            className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-base font-bold text-[#2a1d08]"
                                            style={goldButton}
                                        >
                                            {table.table_no}
                                        </span>
                                        <div>
                                            <h3 className="text-base font-bold">Table {table.table_no}</h3>
                                            <p className="mt-0.5 inline-flex items-center gap-1 text-sm text-white/60">
                                                <Users className="h-3.5 w-3.5" />
                                                {table.occupancy} {table.occupancy === 1 ? "person" : "people"}
                                            </p>
                                        </div>
                                    </div>

                                    <span
                                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${table.is_available
                                            ? "bg-emerald-400/20 text-emerald-100"
                                            : "bg-rose-400/20 text-rose-100"
                                            }`}
                                    >
                                        <span
                                            className={`h-1.5 w-1.5 rounded-full ${table.is_available ? "bg-emerald-300" : "bg-rose-300"
                                                }`}
                                        />
                                        {table.is_available ? "Available" : "Unavailable"}
                                    </span>
                                </div>

                                <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                                    {/* Availability switch */}
                                    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-white/70">
                                        <button
                                            type="button"
                                            role="switch"
                                            aria-checked={table.is_available}
                                            aria-label={`Toggle availability for table ${table.table_no}`}
                                            onClick={() => handleToggle(table.id)}
                                            className={`relative h-6 w-11 shrink-0 rounded-full border transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${table.is_available
                                                ? "border-[#f0d6a0]/60 bg-[#d4af6a]/60"
                                                : "border-white/20 bg-white/10"
                                                }`}
                                        >
                                            <span
                                                className={`absolute top-0.5 h-4.5 w-4.5 rounded-full bg-white shadow transition-all ${table.is_available ? "left-[22px]" : "left-0.5"
                                                    }`}
                                                style={{ height: 18, width: 18 }}
                                            />
                                        </button>
                                        Available
                                    </label>

                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => openEditForm(table)}
                                            aria-label={`Edit table ${table.table_no}`}
                                            className="rounded-lg p-2 text-white/70 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                                            style={glassTile}
                                        >
                                            <Pencil className="h-4 w-4" />
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => setDeleteTarget(table)}
                                            aria-label={`Delete table ${table.table_no}`}
                                            className="rounded-lg p-2 text-rose-200 transition hover:bg-rose-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                                            style={glassTile}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Add / Edit Modal */}
            {showForm && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    onClick={resetForm}
                >
                    <form
                        onSubmit={handleSubmit}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="table-form-title"
                        className="w-full max-w-md space-y-5 rounded-3xl p-6"
                        style={{
                            ...glassCard,
                            background:
                                "linear-gradient(145deg, rgba(40,32,70,0.85) 0%, rgba(20,16,40,0.85) 100%)",
                        }}
                    >
                        <div className="flex items-center justify-between">
                            <h3 id="table-form-title" className="text-xl font-bold text-white">
                                {editingTable ? "Edit Table" : "Add Table"}
                            </h3>

                            <button
                                type="button"
                                onClick={resetForm}
                                aria-label="Close"
                                className="rounded-lg p-1.5 text-white/60 transition hover:bg-white/15 hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Table number */}
                        <div>
                            <label htmlFor="table-no" className="text-sm font-medium text-white/80">
                                Table Number
                            </label>
                            <input
                                id="table-no"
                                value={tableNo}
                                onChange={(e) => setTableNo(e.target.value)}
                                placeholder="e.g. T1"
                                className={inputClass}
                                autoFocus
                                required
                            />
                        </div>

                        {/* Occupancy */}
                        <div>
                            <label htmlFor="table-occupancy" className="text-sm font-medium text-white/80">
                                Occupancy
                            </label>
                            <input
                                id="table-occupancy"
                                type="number"
                                min="1"
                                step="1"
                                value={occupancy}
                                onChange={(e) => setOccupancy(Number(e.target.value))}
                                className={inputClass}
                                required
                            />
                        </div>

                        {formError && (
                            <p
                                role="alert"
                                className="rounded-xl px-3 py-2 text-sm text-rose-100"
                                style={{
                                    background: "rgba(244,63,94,0.16)",
                                    border: "1px solid rgba(251,113,133,0.40)",
                                }}
                            >
                                {formError}
                            </p>
                        )}

                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={resetForm}
                                className="flex-1 rounded-xl py-3 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white"
                                style={glassTile}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                style={goldButton}
                                className="flex-1 rounded-xl py-3 text-sm font-semibold text-[#2a1d08] transition hover:brightness-105 disabled:opacity-50"
                            >
                                {loading ? "Saving..." : editingTable ? "Update Table" : "Add Table"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* Delete confirmation */}
            {deleteTarget && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
                    onClick={() => setDeleteTarget(null)}
                >
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-title"
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-sm rounded-3xl p-6 text-center"
                        style={{
                            ...glassCard,
                            background:
                                "linear-gradient(145deg, rgba(40,32,70,0.85) 0%, rgba(20,16,40,0.85) 100%)",
                        }}
                    >
                        <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-rose-400/20 text-rose-200">
                            <Trash2 className="h-5 w-5" />
                        </span>
                        <h3 id="delete-title" className="text-lg font-bold text-white">
                            Delete Table {deleteTarget.table_no}?
                        </h3>
                        <p className="mt-1 text-sm text-white/60">
                            This table will be removed from the branch. This can't be undone.
                        </p>

                        <div className="mt-5 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setDeleteTarget(null)}
                                className="flex-1 rounded-xl py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white"
                                style={glassTile}
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                onClick={confirmDelete}
                                className="flex-1 rounded-xl border border-rose-300/50 bg-rose-500/70 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TableManagement;