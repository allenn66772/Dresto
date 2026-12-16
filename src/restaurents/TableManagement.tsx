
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
/* Styles                                                              */
/* ------------------------------------------------------------------ */

const auroraStyle: React.CSSProperties = {
    background:
        "linear-gradient(160deg, #000000 0%, #0a0a0a 50%, #151515 100%)",
};

const glassCard: React.CSSProperties = {
    background:
        "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 100%)",
    backdropFilter: "blur(22px) saturate(140%)",
    WebkitBackdropFilter: "blur(22px) saturate(140%)",
    border: "1px solid rgba(255,255,255,0.16)",
    boxShadow:
        "0 10px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.28)",
};

const glassTile: React.CSSProperties = {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.12)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
};

const glassBright: React.CSSProperties = {
    background:
        "linear-gradient(135deg, rgba(255,255,255,0.32) 0%, rgba(255,255,255,0.08) 100%)",
    backdropFilter: "blur(14px) saturate(160%)",
    WebkitBackdropFilter: "blur(14px) saturate(160%)",
    border: "1px solid rgba(255,255,255,0.55)",
    boxShadow:
        "0 10px 28px rgba(255,255,255,0.10), inset 0 1px 0 rgba(255,255,255,0.45)",
};

const whiteButton: React.CSSProperties = {
    background:
        "linear-gradient(135deg, #ffffff 0%, #e5e5e5 55%, #bdbdbd 100%)",
    boxShadow:
        "0 6px 18px rgba(255,255,255,0.18), inset 0 1px 0 rgba(255,255,255,0.8)",
    border: "1px solid rgba(255,255,255,0.6)",
};

const glassModal: React.CSSProperties = {
    ...glassCard,
    background:
        "linear-gradient(145deg, rgba(38,38,38,0.88) 0%, rgba(10,10,10,0.92) 100%)",
};

const alertGlass: React.CSSProperties = {
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.40)",
};

const inputClass =
    "mt-2 w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none backdrop-blur transition focus:border-white focus:ring-2 focus:ring-white/25";

const focusRing =
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80";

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
    /*
     * OWNER AUTHENTICATION
     */
    const selectedRestaurant = useRestaurantStore(
        (state) => state.selectedRestaurant
    );

    /*
     * STAFF AUTHENTICATION
     */
    const staff = useStaffAuthStore((state) => state.staff);

    const staffAuthenticated = useStaffAuthStore(
        (state) => state.isAuthenticated
    );

    const isStaff = staffAuthenticated && !!staff;

    /*
     * BRANCH SELECTION
     *
     * Staff always uses their assigned branch.
     * Owner uses their selected restaurant.
     */
    const branchId = isStaff
        ? staff?.branch_id
            ? String(staff.branch_id)
            : ""
        : selectedRestaurant?.id
            ? String(selectedRestaurant.id)
            : "";

    /*
     * RESTAURANT INFORMATION
     */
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

    /*
     * TABLE STORE
     */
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

    /*
     * QR STORE
     */
    const {
        qrCodes,
        generateQR,
        regenerateQr,
        clearQR,
    } = useQRStore();

    /*
     * LOCAL STATE
     */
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
            <div
                className="relative grid min-h-screen place-items-center overflow-hidden p-6"
                style={auroraStyle}
            >
                <span
                    aria-hidden
                    className="pointer-events-none absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-white/10 blur-3xl"
                />

                <div
                    className="relative rounded-3xl p-8 text-center"
                    style={glassCard}
                >
                    <span
                        className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl text-black"
                        style={whiteButton}
                    >
                        <Armchair className="h-6 w-6" />
                    </span>

                    <h2 className="text-lg font-bold text-white">
                        No branch available
                    </h2>

                    <p className="mt-1 max-w-sm text-sm text-white/60">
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
        <div
            className="relative min-h-screen overflow-hidden"
            style={auroraStyle}
        >
            <span
                aria-hidden
                className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/15 blur-3xl"
            />

            <span
                aria-hidden
                className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-neutral-300/10 blur-3xl"
            />

            <span
                aria-hidden
                className="pointer-events-none absolute bottom-0 left-1/4 h-80 w-80 rounded-full bg-white/10 blur-3xl"
            />

            <div className="relative space-y-6 p-5 text-white sm:p-7">

                {/* Header */}

                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold sm:text-2xl">
                            Table management
                        </h2>

                        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-white/60">
                            {branchName && (
                                <span className="font-medium text-white">
                                    {branchName}
                                </span>
                            )}

                            {branchLocation && (
                                <span className="inline-flex items-center gap-1">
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
                        style={whiteButton}
                        className={`inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-black transition hover:brightness-95 active:translate-y-px ${focusRing}`}
                    >
                        <Plus className="h-4 w-4" strokeWidth={2.5} />
                        Add table
                    </button>
                </div>

                {/* Summary */}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {summary.map(({ label, value, hint, Icon }) => (
                        <div
                            key={label}
                            className="rounded-2xl p-5"
                            style={glassCard}
                        >
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium text-white/70">
                                    {label}
                                </span>

                                <span className="rounded-xl bg-white/15 p-2.5 text-white">
                                    <Icon className="h-4 w-4" />
                                </span>
                            </div>

                            <p className="mt-3 text-3xl font-bold text-white">
                                {value}
                            </p>

                            <p className="mt-1 text-xs text-white/50">
                                {hint}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Errors */}

                {error && (
                    <p
                        role="alert"
                        className="rounded-2xl px-4 py-3 text-sm text-white"
                        style={alertGlass}
                    >
                        {error}
                    </p>
                )}

                {qrError && (
                    <div
                        role="alert"
                        className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm text-white"
                        style={alertGlass}
                    >
                        <span>{qrError}</span>

                        <button
                            type="button"
                            onClick={() => setQrError("")}
                            aria-label="Dismiss QR error"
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
                                className="h-44 animate-pulse rounded-2xl"
                                style={glassTile}
                            />
                        ))}
                    </div>
                ) : displayedTables.length === 0 ? (
                    <div
                        className="rounded-3xl p-10 text-center"
                        style={{
                            ...glassTile,
                            border: "1px dashed rgba(255,255,255,0.25)",
                        }}
                    >
                        <span
                            className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl text-black"
                            style={whiteButton}
                        >
                            <Armchair className="h-6 w-6" />
                        </span>

                        <h3 className="text-lg font-semibold">
                            No tables yet
                        </h3>

                        <p className="mt-1 text-sm text-white/60">
                            Add your first table to get started.
                        </p>

                        <button
                            type="button"
                            onClick={openAddForm}
                            className={`mt-4 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold text-white transition hover:brightness-125 ${focusRing}`}
                            style={glassBright}
                        >
                            <Plus className="h-4 w-4" />
                            Add table
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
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
                                    className={`rounded-2xl p-5 transition-all duration-200 hover:-translate-y-0.5 ${
                                        table.is_available ? "" : "opacity-75"
                                    }`}
                                    style={glassCard}
                                >
                                    {/* Table header */}

                                    <div className="flex items-start justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span
                                                className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-base font-bold text-black"
                                                style={whiteButton}
                                            >
                                                {table.table_no}
                                            </span>

                                            <div>
                                                <h3 className="text-base font-bold">
                                                    Table {table.table_no}
                                                </h3>

                                                <p className="mt-0.5 inline-flex items-center gap-1 text-sm text-white/60">
                                                    <Users className="h-3.5 w-3.5" />
                                                    {table.occupancy}{" "}
                                                    {table.occupancy === 1
                                                        ? "seat"
                                                        : "seats"}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${
                                                table.is_available
                                                    ? "border-white/25 bg-white/10 text-white"
                                                    : "border-white/10 bg-white/5 text-white/50"
                                            }`}
                                        >
                                            {table.is_available
                                                ? "Available"
                                                : "Unavailable"}
                                        </span>
                                    </div>

                                    {/* QR section */}

                                    <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-3">
                                        <div className="mb-3 flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2">
                                                <QrCode className="h-4 w-4 text-white/80" />
                                                <span className="text-sm font-semibold">
                                                    Table QR Code
                                                </span>
                                            </div>

                                            {hasActiveQR ? (
                                                <span className="rounded-full border border-white/20 bg-white/10 px-2 py-1 text-[10px] font-semibold text-white/80">
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="rounded-full border border-white/20 px-2 py-1 text-[10px] font-semibold text-white/50">
                                                    Not generated
                                                </span>
                                            )}
                                        </div>

                                        {/* QR preview */}

                                        {tableQR?.qrCode && (
                                            <>
                                                <div className="mb-3 flex justify-center rounded-xl bg-white p-3">
                                                    <img
                                                        src={tableQR.qrCode}
                                                        alt={`QR code for table ${table.table_no}`}
                                                        className="h-40 w-40 object-contain"
                                                    />
                                                </div>

                                                <div className="mb-3">
                                                    <QRDownloadWarning />
                                                </div>
                                            </>
                                        )}

                                        {hasActiveQR ? (
                                            <div className="space-y-2">
                                                {tableQR?.qrCode ? (
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setViewQRTable(table)
                                                            }
                                                            disabled={qrLoadingTable !== null}
                                                            className={`flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 disabled:opacity-50 ${focusRing}`}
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
                                                            className={`flex items-center justify-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:opacity-50 ${focusRing}`}
                                                        >
                                                            <Download className="h-4 w-4" />
                                                            Download
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <p className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs leading-relaxed text-white/60">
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
                                                    className={`flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
                                                >
                                                    {isGenerating ? (
                                                        <>
                                                            <RefreshCw className="h-4 w-4 animate-spin" />
                                                            Regenerating QR...
                                                        </>
                                                    ) : (
                                                        <>
                                                            <RefreshCw className="h-4 w-4" />
                                                            Regenerate QR
                                                        </>
                                                    )}
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                disabled={qrLoadingTable !== null}
                                                onClick={() =>
                                                    handleGenerateQR(tableId)
                                                }
                                                className={`flex w-full items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50 ${focusRing}`}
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

                                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                                        <label className="flex cursor-pointer items-center gap-2.5 text-sm text-white/70">
                                            <button
                                                type="button"
                                                role="switch"
                                                aria-checked={table.is_available}
                                                aria-label={`Toggle availability for table ${table.table_no}`}
                                                onClick={() =>
                                                    handleToggle(table.id)
                                                }
                                                className={`relative h-6 w-11 shrink-0 rounded-full border transition ${focusRing} ${
                                                    table.is_available
                                                        ? "border-white bg-white"
                                                        : "border-white/25 bg-white/10"
                                                }`}
                                            >
                                                <span
                                                    className={`absolute top-0.5 rounded-full shadow transition-all ${
                                                        table.is_available
                                                            ? "left-[22px] bg-black"
                                                            : "left-0.5 bg-white"
                                                    }`}
                                                    style={{
                                                        height: 18,
                                                        width: 18,
                                                    }}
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
                                                className={`rounded-lg p-2 text-white/70 transition hover:bg-white/15 hover:text-white ${focusRing}`}
                                                style={glassTile}
                                            >
                                                <Pencil className="h-4 w-4" />
                                            </button>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setDeleteTarget(table)
                                                }
                                                aria-label={`Delete table ${table.table_no}`}
                                                className={`rounded-lg p-2 text-white/70 transition hover:bg-white/15 hover:text-white ${focusRing}`}
                                                style={glassTile}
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
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onClick={resetForm}
                >
                    <form
                        onSubmit={handleSubmit}
                        onClick={(e) => e.stopPropagation()}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="table-form-title"
                        className="w-full max-w-md space-y-5 rounded-3xl p-6"
                        style={glassModal}
                    >
                        <div className="flex items-center justify-between">
                            <h3
                                id="table-form-title"
                                className="text-xl font-bold text-white"
                            >
                                {editingTable ? "Edit table" : "Add table"}
                            </h3>

                            <button
                                type="button"
                                onClick={resetForm}
                                aria-label="Close"
                                className={`rounded-lg p-1.5 text-white/60 transition hover:bg-white/15 hover:text-white ${focusRing}`}
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <div>
                            <label
                                htmlFor="table-no"
                                className="text-sm font-medium text-white/80"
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
                                className="text-sm font-medium text-white/80"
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
                                className="rounded-xl px-3 py-2 text-sm text-white"
                                style={alertGlass}
                            >
                                {formError}
                            </p>
                        )}

                        <div className="flex gap-3">
                            <button
                                type="button"
                                onClick={resetForm}
                                className={`flex-1 rounded-xl py-3 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white ${focusRing}`}
                                style={glassTile}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                disabled={loading}
                                style={whiteButton}
                                className={`flex-1 rounded-xl py-3 text-sm font-semibold text-black transition hover:brightness-95 disabled:opacity-50 ${focusRing}`}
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
                        className="w-full max-w-sm rounded-3xl p-6 text-center"
                        style={glassModal}
                    >
                        <div className="flex items-center justify-between">
                            <h3
                                id="view-qr-title"
                                className="text-lg font-bold text-white"
                            >
                                Table {viewQRTable.table_no} QR Code
                            </h3>

                            <button
                                type="button"
                                onClick={() => setViewQRTable(null)}
                                aria-label="Close QR preview"
                                className="rounded-lg p-2 text-white/60 transition hover:bg-white/15 hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {qrCodes[String(viewQRTable.id)]?.qrCode ? (
                            <>
                                <div className="mt-5 flex justify-center rounded-2xl bg-white p-5">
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

                                <p className="mt-3 text-sm text-white/60">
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
                            <p className="mt-5 rounded-xl border border-white/15 bg-white/5 p-4 text-sm text-white/70">
                                QR image is no longer available in this session.
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={() => setViewQRTable(null)}
                            className="mt-2 w-full rounded-xl border border-white/20 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}

            {/* Delete confirmation */}

            {deleteTarget && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onClick={() => setDeleteTarget(null)}
                >
                    <div
                        role="alertdialog"
                        aria-modal="true"
                        aria-labelledby="delete-title"
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-sm rounded-3xl p-6 text-center"
                        style={glassModal}
                    >
                        <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-white/15 text-white">
                            <Trash2 className="h-5 w-5" />
                        </span>

                        <h3
                            id="delete-title"
                            className="text-lg font-bold text-white"
                        >
                            Delete table {deleteTarget.table_no}?
                        </h3>

                        <p className="mt-1 text-sm text-white/60">
                            This table will be removed from the branch. This
                            can't be undone.
                        </p>

                        <div className="mt-5 flex gap-3">
                            <button
                                type="button"
                                onClick={() => setDeleteTarget(null)}
                                className={`flex-1 rounded-xl py-2.5 text-sm font-semibold text-white/80 transition hover:bg-white/15 hover:text-white ${focusRing}`}
                                style={glassTile}
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={confirmDelete}
                                style={whiteButton}
                                className={`flex-1 rounded-xl py-2.5 text-sm font-semibold text-black transition hover:brightness-95 ${focusRing}`}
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
