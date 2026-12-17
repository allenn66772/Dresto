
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
    QrCode,
    Download,
    RefreshCw,
    AlertTriangle,
} from "lucide-react";

import type { RestaurantTable, TableRequest } from "../types/table.types";
import { useTableStore } from "../store/tableStore";
import { useRestaurantStore } from "../store/restaurant.store";
import { useStaffAuthStore } from "../store/staffAuthStore";
import { useQRStore } from "../store/qrStore";

/* ------------------------------------------------------------------ */
/* Shared styles                                                       */
/* ------------------------------------------------------------------ */

const inputClass =
    "mt-2 w-full rounded-xl border border-white/25 bg-black px-4 py-3 text-white placeholder:text-neutral-500 outline-none transition focus:border-white focus:ring-2 focus:ring-white/20";

/* ------------------------------------------------------------------ */
/* QR Download Warning                                                 */
/* ------------------------------------------------------------------ */

const QRDownloadWarning = () => (
    <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-3">
        <div className="flex items-center gap-2 text-amber-400">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span className="text-xs font-semibold">
                Download your QR code now
            </span>
        </div>

        <p className="mt-2 text-xs leading-relaxed text-amber-200/80">
            Your QR image is temporarily stored in memory. Download and save
            it immediately. It will be lost when you log out, refresh the
            page, or close the browser.
        </p>

        <p className="mt-2 text-xs font-medium leading-relaxed text-amber-300">
            Important: Regenerating this QR will invalidate the previously
            printed QR code.
        </p>
    </div>
);

/* ------------------------------------------------------------------ */
/* Component                                                           */
/* ------------------------------------------------------------------ */

const TableManagement = () => {
    const selectedRestaurant = useRestaurantStore(
        (state) => state.selectedRestaurant
    );

    const staff = useStaffAuthStore((state) => state.staff);

    const staffAuthenticated = useStaffAuthStore(
        (state) => state.isAuthenticated
    );

    const isStaff = staffAuthenticated && !!staff;

    const branchId = isStaff
        ? staff?.branch_id
            ? String(staff.branch_id)
            : ""
        : selectedRestaurant?.id
          ? String(selectedRestaurant.id)
          : "";

    const branchInfo = selectedRestaurant as
        | {
              restaurant_name?: string;
              name?: string;
              location?: string;
          }
        | null;

    const branchName = isStaff
        ? staff?.restaurant_name ?? ""
        : branchInfo?.restaurant_name ?? branchInfo?.name ?? "";

    const branchLocation = isStaff
        ? staff?.location ?? ""
        : branchInfo?.location ?? "";

    /* TABLE STORE */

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

    /* QR STORE */

    const { qrCodes, generateQR, regenerateQr, clearQR } = useQRStore();

    /* LOCAL STATE */

    const [showForm, setShowForm] = useState(false);

    const [editingTable, setEditingTable] =
        useState<RestaurantTable | null>(null);

    const [deleteTarget, setDeleteTarget] =
        useState<RestaurantTable | null>(null);

    const [viewQRTable, setViewQRTable] =
        useState<RestaurantTable | null>(null);

    const [tableNo, setTableNo] = useState("");
    const [occupancy, setOccupancy] = useState(4);
    const [formError, setFormError] = useState("");
    const [loadedBranchId, setLoadedBranchId] = useState("");

    const [qrLoadingTable, setQrLoadingTable] = useState<string | null>(null);
    const [qrError, setQrError] = useState("");

    /* ---------------------------------------------------------------- */
    /* Fetch tables                                                     */
    /* ---------------------------------------------------------------- */

    useEffect(() => {
        if (!branchId) {
            setLoadedBranchId("");
            return;
        }

        let cancelled = false;

        setLoadedBranchId("");

        fetchTables(branchId)
            .then(() => {
                if (!cancelled) {
                    setLoadedBranchId(branchId);
                }
            })
            .catch(() => {
                if (!cancelled) {
                    setLoadedBranchId(branchId);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [branchId, fetchTables]);

    /* ---------------------------------------------------------------- */
    /* Form handlers                                                    */
    /* ---------------------------------------------------------------- */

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

    const openEditForm = (table: RestaurantTable) => {
        setEditingTable(table);
        setTableNo(table.table_no);
        setOccupancy(table.occupancy);
        setFormError("");
        setShowForm(true);
    };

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
            setFormError("Restaurant branch is not available.");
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
            setFormError(
                err.response?.data?.message || "Something went wrong."
            );
        }
    };

    /* ---------------------------------------------------------------- */
    /* Delete table                                                     */
    /* ---------------------------------------------------------------- */

    const confirmDelete = async () => {
        if (!deleteTarget || !branchId) return;

        try {
            await removeTable(branchId, String(deleteTarget.id));
            clearQR(String(deleteTarget.id));
        } catch (err) {
            console.error("Delete table failed:", err);
        } finally {
            setDeleteTarget(null);
        }
    };

    /* ---------------------------------------------------------------- */
    /* Availability                                                     */
    /* ---------------------------------------------------------------- */

    const handleToggle = async (tableId: number) => {
        if (!branchId) return;

        try {
            await toggleAvailability(branchId, String(tableId));
        } catch (err) {
            console.error("Toggle availability failed:", err);
        }
    };

    /* ---------------------------------------------------------------- */
    /* Generate QR                                                      */
    /* ---------------------------------------------------------------- */

    const handleGenerateQR = async (tableId: string) => {
        if (!branchId || qrLoadingTable !== null) return;

        setQrError("");
        setQrLoadingTable(tableId);

        try {
            await generateQR(branchId, tableId);
        } catch (err: any) {
            setQrError(
                err.response?.data?.message ||
                    err.message ||
                    "Failed to generate QR code."
            );
        } finally {
            setQrLoadingTable(null);
        }
    };

    /* ---------------------------------------------------------------- */
    /* Regenerate QR                                                    */
    /* ---------------------------------------------------------------- */

    const handleRegenerateQR = async (tableId: string) => {
        if (!branchId || qrLoadingTable !== null) return;

        const confirmed = window.confirm(
            "Regenerating this QR code will invalidate the previously printed QR code. Continue?"
        );

        if (!confirmed) return;

        setQrError("");
        setQrLoadingTable(tableId);

        try {
            await regenerateQr(branchId, tableId);
        } catch (err: any) {
            setQrError(
                err.response?.data?.message ||
                    err.message ||
                    "Failed to regenerate QR code."
            );
        } finally {
            setQrLoadingTable(null);
        }
    };

    /* ---------------------------------------------------------------- */
    /* Download QR                                                      */
    /* ---------------------------------------------------------------- */

    const handleDownloadQR = (tableId: string) => {
        const qr = qrCodes[tableId];

        if (!qr?.qrCode) {
            setQrError(
                "QR image is not available. Regenerate the QR code to get a new image."
            );
            return;
        }

        const link = document.createElement("a");

        link.href = qr.qrCode;
        link.download = `Dresto-Table-${qr.table.table_no}-QR.png`;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    /* ---------------------------------------------------------------- */
    /* No branch available                                              */
    /* ---------------------------------------------------------------- */

    if (!branchId) {
        return (
            <div className="grid min-h-full place-items-center bg-black p-6 text-white">
                <div className="w-full max-w-md rounded-2xl border border-white/25 bg-neutral-950 p-8 text-center">
                    <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-xl border border-white/25">
                        <Armchair className="h-6 w-6" />
                    </span>

                    <h2 className="text-lg font-bold">
                        No branch available
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                        {isStaff
                            ? "Your staff account does not have an assigned restaurant branch."
                            : "Please select a restaurant branch to manage tables."}
                    </p>
                </div>
            </div>
        );
    }

    /* ---------------------------------------------------------------- */
    /* Summary                                                          */
    /* ---------------------------------------------------------------- */

    const currentBranchLoaded = loadedBranchId === branchId;
    const displayedTables = currentBranchLoaded ? tables : [];

    const availableCount = displayedTables.filter(
        (table) => table.is_available
    ).length;

    const unavailableCount = displayedTables.length - availableCount;

    const totalSeats = displayedTables.reduce(
        (sum, table) => sum + table.occupancy,
        0
    );

    const summary = [
        {
            label: "Total tables",
            value: displayedTables.length,
            hint: `${totalSeats} seats in total`,
            Icon: LayoutGrid,
        },
        {
            label: "Available",
            value: availableCount,
            hint: "Ready for guests",
            Icon: CheckCircle2,
        },
        {
            label: "Unavailable",
            value: unavailableCount,
            hint: "Occupied or blocked",
            Icon: XCircle,
        },
    ];

    /* ---------------------------------------------------------------- */
    /* Render                                                            */
    /* ---------------------------------------------------------------- */

    return (
        <div className="min-h-full bg-black text-white">
            <div className="mx-auto w-full max-w-7xl space-y-7 p-5 sm:p-7 lg:p-8">

                {/* Header */}

                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/30 pb-6">
                    <div>
                        <h2 className="text-2xl font-bold sm:text-3xl">
                            Table management
                        </h2>

                        <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-400">
                            {branchName && (
                                <span className="font-medium text-white">
                                    {branchName}
                                </span>
                            )}

                            {branchLocation && (
                                <span className="inline-flex items-center gap-1.5">
                                    <MapPin className="h-3.5 w-3.5" />
                                    {branchLocation}
                                </span>
                            )}

                            {!branchName &&
                                !branchLocation &&
                                "Manage seating for this branch"}
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={openAddForm}
                        className="inline-flex items-center gap-2 rounded-xl border border-white bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
                    >
                        <Plus className="h-4 w-4" />
                        Add table
                    </button>
                </div>

                {/* Summary */}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {summary.map(({ label, value, hint, Icon }) => (
                        <div
                            key={label}
                            className="rounded-2xl border border-white/25 bg-neutral-950 p-5"
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-neutral-300">
                                    {label}
                                </span>

                                <span className="rounded-xl border border-white/20 p-2.5 text-white">
                                    <Icon className="h-4 w-4" />
                                </span>
                            </div>

                            <p className="mt-3 text-3xl font-bold">
                                {value}
                            </p>

                            <p className="mt-1 text-xs text-neutral-500">
                                {hint}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Errors */}

                {error && (
                    <p
                        role="alert"
                        className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                    >
                        {error}
                    </p>
                )}

                {qrError && (
                    <div
                        role="alert"
                        className="flex items-center justify-between gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                    >
                        <span>{qrError}</span>

                        <button
                            type="button"
                            onClick={() => setQrError("")}
                            aria-label="Dismiss QR error"
                            className="rounded-lg p-1 transition hover:bg-red-500/20"
                        >
                            <X className="h-4 w-4" />
                        </button>
                    </div>
                )}

                {/* Table list */}

                {!currentBranchLoaded ? (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {[0, 1, 2].map((i) => (
                            <div
                                key={i}
                                className="h-56 animate-pulse rounded-2xl border border-white/15 bg-neutral-950"
                            />
                        ))}
                    </div>
                ) : displayedTables.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-white/30 bg-neutral-950 p-10 text-center">
                        <span className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-xl border border-white/25">
                            <Armchair className="h-6 w-6" />
                        </span>

                        <h3 className="text-lg font-semibold">
                            No tables yet
                        </h3>

                        <p className="mt-2 text-sm text-neutral-400">
                            Add your first table to get started.
                        </p>

                        <button
                            type="button"
                            onClick={openAddForm}
                            className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-200"
                        >
                            <Plus className="h-4 w-4" />
                            Add table
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {displayedTables.map((table) => {
                            const tableId = String(table.id);
                            const tableQR = qrCodes[tableId];

                            const isGenerating =
                                qrLoadingTable === tableId;

                            const hasActiveQR =
                                Boolean(table.has_active_qr) ||
                                Boolean(tableQR?.qrCode);

                            return (
                                <div
                                    key={table.id}
                                    className={`rounded-2xl border border-white/25 bg-neutral-950 p-5 transition hover:border-white/60 ${
                                        table.is_available ? "" : "opacity-75"
                                    }`}
                                >
                                    {/* Table header */}

                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-white bg-white text-sm font-bold text-black">
                                                {table.table_no}
                                            </span>

                                            <div>
                                                <h3 className="text-base font-bold">
                                                    Table {table.table_no}
                                                </h3>

                                                <p className="mt-1 inline-flex items-center gap-1.5 text-sm text-neutral-400">
                                                    <Users className="h-3.5 w-3.5" />
                                                    {table.occupancy}{" "}
                                                    {table.occupancy === 1
                                                        ? "seat"
                                                        : "seats"}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                                                table.is_available
                                                    ? "border-white/40 bg-green-500 text-black"
                                                    : "border-white/20 bg-red-500 text-neutral-400"
                                            }`}
                                        >
                                            {table.is_available
                                                ? "Available"
                                                : "Unavailable"}
                                        </span>
                                    </div>

                                    {/* QR section */}

                                    <div className="mt-5 rounded-xl border border-white/20 bg-black p-4">
                                        <div className="mb-4 flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2">
                                                <QrCode className="h-4 w-4" />
                                                <span className="text-sm font-semibold">
                                                    Table QR Code
                                                </span>
                                            </div>

                                            {hasActiveQR ? (
                                                <span className="rounded-full border border-white/30 bg-green-500 px-2.5 py-1 text-[10px] font-semibold text-black">
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="rounded-full border border-white/20 px-2.5 py-1 text-[10px] font-semibold text-neutral-400">
                                                    Not generated
                                                </span>
                                            )}
                                        </div>

                                        {/* QR preview */}

                                        {tableQR?.qrCode && (
                                            <>
                                                <div className="mb-4 flex justify-center rounded-xl bg-white p-3">
                                                    <img
                                                        src={tableQR.qrCode}
                                                        alt={`QR code for table ${table.table_no}`}
                                                        className="h-40 w-40 object-contain"
                                                    />
                                                </div>

                                                <div className="mb-4">
                                                    <QRDownloadWarning />
                                                </div>
                                            </>
                                        )}

                                        {hasActiveQR ? (
                                            <div className="space-y-3">
                                                {tableQR?.qrCode ? (
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setViewQRTable(table)
                                                            }
                                                            disabled={qrLoadingTable !== null}
                                                            className="flex items-center justify-center gap-2 rounded-xl border border-white/30 px-3 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-black disabled:opacity-50"
                                                        >
                                                            <QrCode className="h-4 w-4" />
                                                            View QR
                                                        </button>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleDownloadQR(tableId)
                                                            }
                                                            disabled={qrLoadingTable !== null}
                                                            className="flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:opacity-50"
                                                        >
                                                            <Download className="h-4 w-4" />
                                                            Download
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <p className="rounded-xl border border-white/15 bg-neutral-950 px-3 py-3 text-xs leading-relaxed text-neutral-400">
                                                        An active QR already exists,
                                                        but its image is unavailable
                                                        in this session. Regenerate
                                                        it to obtain a new downloadable
                                                        QR.
                                                    </p>
                                                )}

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        handleRegenerateQR(tableId)
                                                    }
                                                    disabled={qrLoadingTable !== null}
                                                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
                                                >
                                                    <RefreshCw
                                                        className={`h-4 w-4 ${
                                                            isGenerating
                                                                ? "animate-spin"
                                                                : ""
                                                        }`}
                                                    />
                                                    {isGenerating
                                                        ? "Regenerating QR..."
                                                        : "Regenerate QR"}
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                disabled={qrLoadingTable !== null}
                                                onClick={() =>
                                                    handleGenerateQR(tableId)
                                                }
                                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                {isGenerating ? (
                                                    <>
                                                        <RefreshCw className="h-4 w-4 animate-spin" />
                                                        Generating QR...
                                                    </>
                                                ) : (
                                                    <>
                                                        <QrCode className="h-4 w-4" />
                                                        Generate QR
                                                    </>
                                                )}
                                            </button>
                                        )}
                                    </div>

                                    {/* Table controls */}

                                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/20 pt-4">
                                        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-neutral-300">
                                            <button
                                                type="button"
                                                role="switch"
                                                aria-checked={table.is_available}
                                                aria-label={`Toggle availability for table ${table.table_no}`}
                                                onClick={() =>
                                                    handleToggle(table.id)
                                                }
                                                className={`relative h-6 w-11 shrink-0 rounded-full border transition ${
                                                    table.is_available
                                                        ? "border-white bg-white"
                                                        : "border-white/30 bg-neutral-800"
                                                }`}
                                            >
                                                <span
                                                    className={`absolute top-0.5 h-[18px] w-[18px] rounded-full shadow transition-all ${
                                                        table.is_available
                                                            ? "left-[22px] bg-black"
                                                            : "left-0.5 bg-white"
                                                    }`}
                                                />
                                            </button>

                                            Available
                                        </label>

                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    openEditForm(table)
                                                }
                                                aria-label={`Edit table ${table.table_no}`}
                                                className="rounded-xl border border-white/25 p-2.5 text-neutral-300 transition hover:bg-white hover:text-black"
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setDeleteTarget(table)
                                                }
                                                aria-label={`Delete table ${table.table_no}`}
                                                className="rounded-xl border border-red-500/40 p-2.5 text-red-400 transition hover:bg-red-500 hover:text-white"
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>

            {/* Add / Edit Modal */}

            {showForm && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                    onClick={resetForm}
                >
                    <form
                        onSubmit={handleSubmit}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="table-form-title"
                        className="w-full max-w-md space-y-5 rounded-2xl border border-white/25 bg-neutral-950 p-6 shadow-2xl"
                    >
                        <div className="flex items-center justify-between">
                            <h3
                                id="table-form-title"
                                className="text-xl font-bold"
                            >
                                {editingTable ? "Edit table" : "Add table"}
                            </h3>

                            <button
                                type="button"
                                onClick={resetForm}
                                aria-label="Close"
                                className="rounded-xl border border-white/20 p-2 text-neutral-400 transition hover:bg-white hover:text-black"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div>
                            <label
                                htmlFor="table-no"
                                className="text-sm font-medium text-neutral-300"
                            >
                                Table number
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

                        <div>
                            <label
                                htmlFor="table-occupancy"
                                className="text-sm font-medium text-neutral-300"
                            >
                                Occupancy
                            </label>

                            <input
                                id="table-occupancy"
                                type="number"
                                min="1"
                                step="1"
                                value={occupancy}
                                onChange={(e) =>
                                    setOccupancy(Number(e.target.value))
                                }
                                className={inputClass}
                                required
                            />
                        </div>

                        {formError && (
                            <p
                                role="alert"
                                className="rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300"
                            >
                                {formError}
                            </p>
                        )}

                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={resetForm}
                                className="flex-1 rounded-xl border border-white/25 py-3 text-sm font-semibold transition hover:bg-white hover:text-black"
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex-1 rounded-xl bg-white py-3 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:opacity-50"
                            >
                                {loading
                                    ? "Saving..."
                                    : editingTable
                                      ? "Update table"
                                      : "Add table"}
                            </button>
                        </div>
                    </form>
                </div>
            )}

            {/* View QR Modal */}

            {viewQRTable && (
                <div
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                    onClick={() => setViewQRTable(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="view-qr-title"
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-sm rounded-2xl border border-white/25 bg-neutral-950 p-6 text-center shadow-2xl"
                    >
                        <div className="flex items-center justify-between gap-3">
                            <h3
                                id="view-qr-title"
                                className="text-lg font-bold"
                            >
                                Table {viewQRTable.table_no} QR Code
                            </h3>

                            <button
                                type="button"
                                onClick={() => setViewQRTable(null)}
                                aria-label="Close QR preview"
                                className="rounded-xl border border-white/20 p-2 text-neutral-400 transition hover:bg-white hover:text-black"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {qrCodes[String(viewQRTable.id)]?.qrCode ? (
                            <>
                                <div className="mt-5 flex justify-center rounded-xl bg-white p-5">
                                    <img
                                        src={
                                            qrCodes[String(viewQRTable.id)]
                                                .qrCode
                                        }
                                        alt={`QR code for table ${viewQRTable.table_no}`}
                                        className="h-64 w-64 object-contain"
                                    />
                                </div>

                                <div className="mt-4 text-left">
                                    <QRDownloadWarning />
                                </div>

                                <p className="mt-3 text-sm text-neutral-400">
                                    Scan this QR code to access the table service.
                                </p>

                                <button
                                    type="button"
                                    onClick={() =>
                                        handleDownloadQR(
                                            String(viewQRTable.id)
                                        )
                                    }
                                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200"
                                >
                                    <Download className="h-4 w-4" />
                                    Download QR Code
                                </button>
                            </>
                        ) : (
                            <p className="mt-5 rounded-xl border border-white/15 bg-black p-4 text-sm text-neutral-400">
                                QR image is no longer available in this session.
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={() => setViewQRTable(null)}
                            className="mt-2 w-full rounded-xl border border-white/25 px-4 py-3 text-sm font-medium transition hover:bg-white hover:text-black"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* Delete confirmation */}

            {deleteTarget && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
                    onClick={() => setDeleteTarget(null)}
                >
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-title"
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-sm rounded-2xl border border-white/25 bg-neutral-950 p-6 text-center shadow-2xl"
                    >
                        <span className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl border border-red-500/30 text-red-400">
                            <Trash2 className="h-5 w-5" />
                        </span>

                        <h3
                            id="delete-title"
                            className="text-lg font-bold"
                        >
                            Delete table {deleteTarget.table_no}?
                        </h3>

                        <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                            This table will be removed from the branch. This
                            can't be undone.
                        </p>

                        <div className="mt-6 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setDeleteTarget(null)}
                                className="flex-1 rounded-xl border border-white/25 py-2.5 text-sm font-semibold transition hover:bg-white hover:text-black"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={confirmDelete}
                                className="flex-1 rounded-xl bg-red-500 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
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
