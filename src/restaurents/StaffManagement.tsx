
import { useEffect, useState, type FormEvent } from "react";

import { useStaffStore } from "../store/staffStore";
import { useRestaurantStore } from "../store/restaurant.store";

interface CreatedStaffCredentials {
    username: string;
    password: string;
    role: "manager" | "waiter";
}

const orange =
    "bg-green-700 hover:bg-white hover:text-black text-white";

const card =
    "rounded-3xl border border-white/10 bg-zinc-900 p-4 sm:p-6";

const inputClass =
    "mt-1 w-full rounded-xl border border-white/10 bg-neutral-950 px-3 py-2.5 text-sm text-white placeholder:text-neutral-500 outline-none transition focus:border-orange-500";

const actionBtn =
    "flex-1 rounded-xl border px-4 py-2 text-xs font-semibold transition disabled:opacity-50 sm:flex-none";

const StaffManagement = () => {
    const { selectedRestaurant } = useRestaurantStore();

    const {
        staff,
        loading,
        error,
        fetchStaff,
        addStaff,
        changeStaffStatus,
        removeStaff,
    } = useStaffStore();

    const branchId = selectedRestaurant
        ? String(selectedRestaurant.id)
        : "";

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState<"manager" | "waiter">("waiter");

    const [success, setSuccess] = useState("");
    const [formError, setFormError] = useState("");

    const [createdCredentials, setCreatedCredentials] =
        useState<CreatedStaffCredentials | null>(null);

    const [showCreatedPassword, setShowCreatedPassword] =
        useState(false);

    const [copyMessage, setCopyMessage] = useState("");

    const activeStaffCount = staff.filter(
        (member) => member.status === "active"
    ).length;

    const staffLoginUrl =
        `${window.location.origin}/staff/login`;

    useEffect(() => {
        setCreatedCredentials(null);
        setShowCreatedPassword(false);
        setCopyMessage("");
        setSuccess("");
        setFormError("");

        if (branchId) {
            fetchStaff(branchId).catch(() => {});
        }
    }, [branchId, fetchStaff]);

    const copyToClipboard = async (
        value: string,
        message: string
    ) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopyMessage(message);
        } catch {
            setCopyMessage(
                "Unable to copy automatically. Please copy manually."
            );
        }
    };

    const handleCopyAll = async () => {
        if (!createdCredentials) return;

        const details = `
DRESTO - STAFF LOGIN DETAILS

Restaurant: ${selectedRestaurant?.restaurant_name}
Username: ${createdCredentials.username}
Password: ${createdCredentials.password}
Role: ${createdCredentials.role}
Login URL: ${staffLoginUrl}

Please keep these credentials secure.
        `.trim();

        await copyToClipboard(
            details,
            "All login details copied successfully."
        );
    };

    const handleCreateStaff = async (
        e: FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        setSuccess("");
        setFormError("");
        setCopyMessage("");
        setCreatedCredentials(null);

        if (!branchId) {
            setFormError("Please select a restaurant branch.");
            return;
        }

        if (!username.trim() || !password) {
            setFormError(
                "Username and password are required."
            );
            return;
        }

        if (password.length < 8) {
            setFormError(
                "Password must contain at least 8 characters."
            );
            return;
        }

        try {
            const newCredentials = {
                username: username.trim(),
                password,
                role,
            };

            await addStaff(branchId, newCredentials);

            setCreatedCredentials(newCredentials);

            setUsername("");
            setPassword("");
            setRole("waiter");
            setShowCreatedPassword(false);

            setSuccess("Staff account created successfully.");
        } catch (err: any) {
            setFormError(
                err.response?.data?.message ||
                "Failed to create staff account."
            );
        }
    };

    const handleToggleStatus = async (
        staffId: string,
        currentStatus: "active" | "revoked"
    ) => {
        setSuccess("");
        setFormError("");

        try {
            const newStatus =
                currentStatus === "active"
                    ? "revoked"
                    : "active";

            await changeStaffStatus(
                branchId,
                staffId,
                newStatus
            );

            setSuccess(
                `Staff account ${newStatus} successfully.`
            );
        } catch (err: any) {
            setFormError(
                err.response?.data?.message ||
                "Failed to update staff status."
            );
        }
    };

    const handleDeleteStaff = async (staffId: string) => {
        const confirmed = window.confirm(
            "Are you sure you want to permanently delete this staff account?"
        );

        if (!confirmed) return;

        setSuccess("");
        setFormError("");

        try {
            await removeStaff(branchId, staffId);
            setSuccess("Staff account deleted successfully.");
        } catch (err: any) {
            setFormError(
                err.response?.data?.message ||
                "Failed to delete staff account."
            );
        }
    };

    if (!selectedRestaurant) {
        return (
            <div className="grid min-h-screen place-items-center bg-neutral-950 p-6">
                <div className={`${card} text-center text-neutral-400`}>
                    Please select a restaurant branch to manage staff.
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white">
            <div className="mx-auto max-w-4xl space-y-5 p-4 sm:p-7">

                {/* Header */}
                <header>
                    <h1 className="text-3xl font-extrabold">
                        Staff Management
                    </h1>

                    <p className="mt-1 text-sm text-neutral-400">
                        Manage staff access for{" "}
                        <span className="font-medium text-red-500">
                            {selectedRestaurant.restaurant_name}
                        </span>.
                    </p>
                </header>

                {/* Create Staff */}
                <section className={card}>
                    <h2 className="mb-4 text-lg font-semibold">
                        Create Staff Account
                    </h2>

                    <form
                        onSubmit={handleCreateStaff}
                        className="space-y-4"
                    >
                        <div className="grid gap-4 sm:grid-cols-2">

                            {/* Username */}
                            <div>
                                <label
                                    htmlFor="staff-username"
                                    className="text-sm text-neutral-300"
                                >
                                    Username
                                </label>

                                <input
                                    id="staff-username"
                                    type="text"
                                    value={username}
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                    placeholder="Enter staff username"
                                    className={inputClass}
                                    required
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label
                                    htmlFor="staff-password"
                                    className="text-sm text-neutral-300"
                                >
                                    Password
                                </label>

                                <input
                                    id="staff-password"
                                    type="password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    placeholder="Minimum 8 characters"
                                    className={inputClass}
                                    required
                                    minLength={8}
                                />
                            </div>

                            {/* Role */}
                            <div>
                                <label
                                    htmlFor="staff-role"
                                    className="text-sm text-neutral-300"
                                >
                                    Staff Role
                                </label>

                                <select
                                    id="staff-role"
                                    value={role}
                                    onChange={(e) =>
                                        setRole(
                                            e.target.value as "manager" | "waiter"
                                        )
                                    }
                                    className={inputClass}
                                >
                                    <option value="waiter">
                                        Waiter
                                    </option>

                                    <option value="manager">
                                        Manager
                                    </option>
                                </select>

                                <p className="mt-1 text-xs text-neutral-500">
                                    Managers can manage staff within their assigned branch.
                                </p>
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full rounded-2xl px-6 py-3 font-semibold disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto ${orange}`}
                        >
                            {loading
                                ? "Please wait..."
                                : "Create Staff"}
                        </button>
                    </form>
                </section>

                {/* Newly Created Staff Credentials */}
                {createdCredentials && (
                    <section className="overflow-hidden rounded-3xl border border-orange-500/30 bg-gradient-to-br from-orange-500/10 to-neutral-900 p-5 sm:p-6">

                        <div className="mb-5 flex items-center gap-3">
                            <div className="grid size-11 place-items-center rounded-xl bg-emerald-500/15 text-xl text-emerald-400">
                                ✓
                            </div>

                            <div>
                                <h2 className="text-lg font-bold">
                                    Staff Account Created!
                                </h2>

                                <p className="text-xs text-neutral-400">
                                    Share these login details with your staff member.
                                </p>
                            </div>
                        </div>

                        <div className="space-y-4">

                            {/* Username */}
                            <div>
                                <label className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                                    Username
                                </label>

                                <div className="mt-1 flex items-center gap-2">
                                    <input
                                        readOnly
                                        value={createdCredentials.username}
                                        className={inputClass}
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            copyToClipboard(
                                                createdCredentials.username,
                                                "Username copied."
                                            )
                                        }
                                        className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-xs font-semibold hover:bg-white/15"
                                    >
                                        Copy
                                    </button>
                                </div>
                            </div>

                            {/* Password */}
                            <div>
                                <label className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                                    Password
                                </label>

                                <div className="mt-1 flex items-center gap-2">
                                    <input
                                        readOnly
                                        type={
                                            showCreatedPassword
                                                ? "text"
                                                : "password"
                                        }
                                        value={createdCredentials.password}
                                        className={inputClass}
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowCreatedPassword(
                                                !showCreatedPassword
                                            )
                                        }
                                        className="rounded-xl border border-white/10 bg-white/10 px-3 py-3 text-xs font-semibold hover:bg-white/15"
                                    >
                                        {showCreatedPassword
                                            ? "Hide"
                                            : "Show"}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            copyToClipboard(
                                                createdCredentials.password,
                                                "Password copied."
                                            )
                                        }
                                        className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-xs font-semibold hover:bg-white/15"
                                    >
                                        Copy
                                    </button>
                                </div>
                            </div>

                            {/* Role */}
                            <div>
                                <label className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                                    Assigned Role
                                </label>

                                <p className="mt-1 text-sm font-semibold capitalize text-white">
                                    {createdCredentials.role}
                                </p>
                            </div>

                            {/* Login URL */}
                            <div>
                                <label className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                                    Staff Login Page
                                </label>

                                <div className="mt-1 flex items-center gap-2">
                                    <input
                                        readOnly
                                        value={staffLoginUrl}
                                        className={inputClass}
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            copyToClipboard(
                                                staffLoginUrl,
                                                "Login URL copied."
                                            )
                                        }
                                        className="rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-xs font-semibold hover:bg-white/15"
                                    >
                                        Copy
                                    </button>
                                </div>
                            </div>

                            {/* Copy All */}
                            <button
                                type="button"
                                onClick={handleCopyAll}
                                className={`w-full rounded-xl px-5 py-3 text-sm font-bold transition hover:brightness-110 ${orange}`}
                            >
                                Copy All Login Details
                            </button>

                            {copyMessage && (
                                <p
                                    role="status"
                                    className="text-center text-xs text-emerald-400"
                                >
                                    {copyMessage}
                                </p>
                            )}

                            <p className="text-xs leading-relaxed text-neutral-500">
                                Important: This password is shown only
                                after account creation. Save it securely
                                and share it privately with your staff.
                            </p>
                        </div>
                    </section>
                )}

                {/* Feedback */}
                {(formError || error) && (
                    <div
                        role="alert"
                        className="rounded-2xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
                    >
                        {formError || error}
                    </div>
                )}

                {success && !createdCredentials && (
                    <div
                        role="status"
                        className="rounded-2xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300"
                    >
                        {success}
                    </div>
                )}

                {/* Staff List */}
                <section className={card}>
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-lg font-semibold">
                            Staff Accounts
                        </h2>

                        <div className="flex flex-wrap gap-2">
                            <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-400">
                                {activeStaffCount} Active
                            </span>

                            <span className="rounded-full bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-400">
                                {staff.length} Total
                            </span>
                        </div>
                    </div>

                    {loading && staff.length === 0 ? (
                        <p className="py-8 text-center text-neutral-400">
                            Loading staff accounts...
                        </p>
                    ) : staff.length === 0 ? (
                        <p className="py-8 text-center text-neutral-400">
                            No staff accounts found. Create your first account above.
                        </p>
                    ) : (
                        <ul className="space-y-3">
                            {staff.map((member) => (
                                <li
                                    key={member.id}
                                    className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-neutral-900 p-4 transition hover:border-orange-500/60 sm:flex-row sm:items-center sm:justify-between"
                                >
                                    <div className="flex items-center gap-3">
                                        <span
                                            className={`grid size-11 shrink-0 place-items-center rounded-full text-base font-bold uppercase ${orange}`}
                                        >
                                            {member.username.charAt(0)}
                                        </span>

                                        <div>
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-semibold">
                                                    {member.username}
                                                </h3>

                                                <span
                                                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                                                        member.status === "active"
                                                            ? "bg-emerald-500/15 text-emerald-400"
                                                            : "bg-red-500/15 text-red-400"
                                                    }`}
                                                >
                                                    {member.status}
                                                </span>

                                                <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-xs font-semibold capitalize text-blue-400">
                                                    {member.role}
                                                </span>
                                            </div>

                                            <p className="mt-1 text-xs text-neutral-400">
                                                Staff ID: {member.id}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex gap-2">
                                        <button
                                            type="button"
                                            disabled={loading}
                                            onClick={() =>
                                                handleToggleStatus(
                                                    String(member.id),
                                                    member.status
                                                )
                                            }
                                            className={`${actionBtn} border-white/10 bg-white/5 hover:bg-white/10`}
                                        >
                                            {member.status === "active"
                                                ? "Revoke Access"
                                                : "Activate"}
                                        </button>

                                        <button
                                            type="button"
                                            disabled={loading}
                                            onClick={() =>
                                                handleDeleteStaff(
                                                    String(member.id)
                                                )
                                            }
                                            className={`${actionBtn} border-red-500/30 text-red-400 hover:bg-red-500/10`}
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </div>
        </div>
    );
};

export default StaffManagement;
