import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
    ArrowRight,
    Building2,
    Eye,
    EyeOff,
    FileText,
    Hash,
    Lock,
    Mail,
    Phone,
    ShieldCheck,
    User,
} from "lucide-react";
import axios from "axios";

import { useAuthStore } from "../features/auth/auth.store";
import type { HotelOwner } from "../features/auth/auth.types";
import { useRestaurantStore } from "../store/restaurant.store";

type OwnerRegisterPayload = Omit<HotelOwner, "id" | "role"> & {
    registration_number: string;
    gst_number: string;
    password: string;
};

type OwnerLoginPayload = Pick<HotelOwner, "email"> & {
    password: string;
};

const emptyForm: OwnerRegisterPayload = {
    owner_name: "",
    hotel_name: "",
    registration_number: "",
    gst_number: "",
    email: "",
    phone: "",
    password: "",
};

export default function HotelOwnerAuthCard() {
    const navigate = useNavigate();
    const location = useLocation();

    const isRegister = location.pathname === "/owner/register";

    // Authentication store
    const hotelOwnerRegister = useAuthStore((s) => s.ownerRegister);
    const hotelOwnerLogin = useAuthStore((s) => s.ownerLogin);

    // Restaurant store
    const fetchRestaurants = useRestaurantStore((s) => s.fetchRestaurants);

    const [formData, setFormData] = useState<OwnerRegisterPayload>(emptyForm);

    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        const message = (
            location.state as {
                registrationMessage?: string;
            } | null
        )?.registrationMessage;

        setSuccess(message ?? "");
    }, [location.state]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: name === "gst_number" ? value.toUpperCase() : value,
        }));

        setError("");
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            if (isRegister) {
                // OWNER REGISTRATION
                const payload: OwnerRegisterPayload = {
                    owner_name: formData.owner_name.trim(),
                    hotel_name: formData.hotel_name.trim(),
                    registration_number: formData.registration_number.trim(),
                    gst_number: formData.gst_number.trim().toUpperCase(),
                    email: formData.email.trim().toLowerCase(),
                    phone: formData.phone.trim(),
                    password: formData.password,
                };

                await hotelOwnerRegister(payload);

                setFormData(emptyForm);

                navigate("/owner/login", {
                    replace: true,
                    state: {
                        registrationMessage:
                            "Registration successful. Please log in.",
                    },
                });
            } else {
                // OWNER LOGIN
                const payload: OwnerLoginPayload = {
                    email: formData.email.trim().toLowerCase(),
                    password: formData.password,
                };

                // 1. Authenticate owner
                // This should also initialize the access token.
                await hotelOwnerLogin(payload);

                // 2. Fetch restaurants belonging to this owner
                await fetchRestaurants();

                // 3. Read the latest Zustand state
                const { selectedRestaurant, error: restaurantError } =
                    useRestaurantStore.getState();

                // 4. Check whether a restaurant exists
                if (!selectedRestaurant) {
                    throw new Error(
                        restaurantError ||
                            "No restaurant found. Please create a restaurant profile first."
                    );
                }

                // 5. Navigate to owner dashboard
                navigate("/overview", { replace: true });
            }
        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                setError(
                    err.response?.data?.message ||
                        "Something went wrong. Please try again."
                );
            } else if (err instanceof Error) {
                setError(err.message);
            } else {
                setError("Something went wrong. Please try again.");
            }
        } finally {
            setLoading(false);
        }
    };

    const handleAuthSwitch = () => {
        setError("");
        setSuccess("");
        setShowPassword(false);
        setFormData(emptyForm);

        navigate(isRegister ? "/owner/login" : "/owner/register");
    };

    /* ---------------- Monochrome style tokens ---------------- */
    const inputClass =
        "w-full rounded-xl border border-white/20 bg-white/5 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-neutral-500 transition-colors focus:border-white focus:outline-none focus:ring-2 focus:ring-white/20";

    const labelClass = "mb-1 block text-xs font-semibold text-neutral-300";

    const iconClass =
        "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500";

    const focusRing =
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black";

    return (
        <div className="flex min-h-screen items-center justify-center bg-black p-4 font-sans text-white sm:p-6">
            <div className="relative flex min-h-[680px] w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/15 bg-black md:rounded-[2.5rem]">
                {/* BRANDING PANEL: inverted (white with black text) */}
                <motion.div
                    initial={false}
                    animate={{ x: isRegister ? "100%" : "0%" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-0 left-0 top-0 z-20 hidden w-1/2 flex-col justify-between overflow-hidden rounded-[2.5rem] bg-white p-10 text-black md:flex lg:p-12"
                >
                    <div className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-neutral-300/60 blur-3xl" />

                    <p className="text-xs font-medium uppercase tracking-widest text-neutral-500">
                        {isRegister ? "Partner with Dresto" : "Owner portal"}
                    </p>

                    <div className="relative z-10 my-auto py-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={isRegister ? "reg-text" : "login-text"}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -15 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-4"
                            >
                                <h1 className="text-5xl font-extrabold leading-tight tracking-tight lg:text-6xl">
                                    {isRegister ? (
                                        <>
                                            List your hotel <br />
                                            <span className="text-neutral-500">in minutes</span>
                                        </>
                                    ) : (
                                        <>
                                            Run your hotel <br />
                                            <span className="text-neutral-500">with ease</span>
                                        </>
                                    )}
                                </h1>

                                <p className="max-w-xs text-sm leading-relaxed text-neutral-600">
                                    {isRegister
                                        ? "Create your owner account to manage bookings, rooms, staff and revenue in one place."
                                        : "Sign in to track bookings, manage rooms and see how your property is performing."}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="flex items-center justify-between border-t border-black/15 pt-6 text-xs text-neutral-600">
                        <span>© {new Date().getFullYear()} Dresto</span>

                        <div className="flex items-center gap-1.5">
                            <ShieldCheck className="h-4 w-4" />
                            <span>Secure 256-bit</span>
                        </div>
                    </div>
                </motion.div>

                {/* FORM PANEL */}
                <motion.div
                    initial={false}
                    animate={{ x: isRegister ? "-100%" : "0%" }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="z-10 flex w-full flex-col justify-between bg-black p-6 text-white max-md:!transform-none sm:p-10 md:ml-[50%] md:w-1/2"
                >
                    {/* HEADER */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-500 text-sm font-bold text-black">
                                D
                            </div>
                            <span className="text-lg font-bold tracking-tight">Dresto</span>
                        </div>

                        <button
                            type="button"
                            onClick={handleAuthSwitch}
                            className={`rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-black ${focusRing}`}
                        >
                            {isRegister ? "Sign in" : "Sign up"}
                        </button>
                    </div>

                    {/* FORM CONTENT */}
                    <div className="mx-auto my-auto w-full max-w-md py-4">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={isRegister ? "register-form" : "login-form"}
                                initial={{ opacity: 0, x: isRegister ? 20 : -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: isRegister ? -20 : 20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="mb-4">
                                    <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                        {isRegister ? "Create owner account" : "Owner sign in"}
                                    </h2>

                                    <p className="mt-1 text-xs text-neutral-400">
                                        {isRegister
                                            ? "Tell us about you and your property."
                                            : "Welcome back! Please enter your details."}
                                    </p>
                                </div>

                                {/* Success: outlined. Error: solid white, so it stands out without colour */}
                                {success && (
                                    <div
                                        role="status"
                                        className="mb-3 rounded-xl border border-white/30 bg-white/10 p-3 text-xs text-white"
                                    >
                                        {success}
                                    </div>
                                )}

                                {error && (
                                    <div
                                        role="alert"
                                        className="mb-3 rounded-xl bg-white p-3 text-xs font-medium text-black"
                                    >
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-3">
                                    {/* REGISTRATION FIELDS */}
                                    {isRegister && (
                                        <>
                                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                                <div>
                                                    <label htmlFor="owner_name" className={labelClass}>
                                                        Owner name
                                                    </label>
                                                    <div className="relative">
                                                        <User className={iconClass} />
                                                        <input
                                                            id="owner_name"
                                                            type="text"
                                                            name="owner_name"
                                                            required
                                                            minLength={2}
                                                            maxLength={100}
                                                            placeholder="Name"
                                                            value={formData.owner_name}
                                                            onChange={handleChange}
                                                            className={inputClass}
                                                            autoComplete="name"
                                                        />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label htmlFor="hotel_name" className={labelClass}>
                                                        Hotel name
                                                    </label>
                                                    <div className="relative">
                                                        <Building2 className={iconClass} />
                                                        <input
                                                            id="hotel_name"
                                                            type="text"
                                                            name="hotel_name"
                                                            required
                                                            minLength={2}
                                                            maxLength={120}
                                                            placeholder="Enter hotel name"
                                                            value={formData.hotel_name}
                                                            onChange={handleChange}
                                                            className={inputClass}
                                                            autoComplete="organization"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                                <div>
                                                    <label htmlFor="registration_number" className={labelClass}>
                                                        Reg. number
                                                    </label>
                                                    <div className="relative">
                                                        <Hash className={iconClass} />
                                                        <input
                                                            id="registration_number"
                                                            type="text"
                                                            name="registration_number"
                                                            required
                                                            placeholder="Enter your reg no"
                                                            value={formData.registration_number}
                                                            onChange={handleChange}
                                                            className={inputClass}
                                                        />
                                                    </div>
                                                </div>

                                                <div>
                                                    <label htmlFor="gst_number" className={labelClass}>
                                                        GST number
                                                    </label>
                                                    <div className="relative">
                                                        <FileText className={iconClass} />
                                                        <input
                                                            id="gst_number"
                                                            type="text"
                                                            name="gst_number"
                                                            required
                                                            maxLength={15}
                                                            placeholder="Enter a valid GST number"
                                                            value={formData.gst_number}
                                                            onChange={handleChange}
                                                            className={inputClass}
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </>
                                    )}

                                    {/* EMAIL AND PHONE */}
                                    <div
                                        className={
                                            isRegister ? "grid grid-cols-1 gap-3 sm:grid-cols-2" : ""
                                        }
                                    >
                                        <div>
                                            <label htmlFor="email" className={labelClass}>
                                                Email address
                                            </label>
                                            <div className="relative">
                                                <Mail className={iconClass} />
                                                <input
                                                    id="email"
                                                    type="email"
                                                    name="email"
                                                    required
                                                    maxLength={254}
                                                    placeholder="Enter a valid email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    className={inputClass}
                                                    autoComplete="email"
                                                />
                                            </div>
                                        </div>

                                        {isRegister && (
                                            <div>
                                                <label htmlFor="phone" className={labelClass}>
                                                    Phone number
                                                </label>
                                                <div className="relative">
                                                    <Phone className={iconClass} />
                                                    <input
                                                        id="phone"
                                                        type="tel"
                                                        name="phone"
                                                        required
                                                        placeholder="Enter phone number"
                                                        value={formData.phone}
                                                        onChange={handleChange}
                                                        className={inputClass}
                                                        autoComplete="tel"
                                                    />
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* PASSWORD */}
                                    <div>
                                        <label htmlFor="password" className={labelClass}>
                                            Password
                                        </label>
                                        <div className="relative">
                                            <Lock className={iconClass} />
                                            <input
                                                id="password"
                                                type={showPassword ? "text" : "password"}
                                                name="password"
                                                required
                                                minLength={8}
                                                maxLength={72}
                                                placeholder="••••••••"
                                                value={formData.password}
                                                onChange={handleChange}
                                                className={`${inputClass} pr-10`}
                                                autoComplete={
                                                    isRegister ? "new-password" : "current-password"
                                                }
                                            />

                                            <button
                                                type="button"
                                                onClick={() => setShowPassword((prev) => !prev)}
                                                aria-label={
                                                    showPassword ? "Hide password" : "Show password"
                                                }
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 transition-colors hover:text-white focus:outline-none focus-visible:text-white"
                                            >
                                                {showPassword ? (
                                                    <EyeOff className="h-4 w-4" />
                                                ) : (
                                                    <Eye className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {/* SUBMIT */}
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className={`mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
                                    >
                                        <span>
                                            {loading
                                                ? "Please wait..."
                                                : isRegister
                                                  ? "Create account"
                                                  : "Sign in"}
                                        </span>

                                        {!loading && <ArrowRight className="h-4 w-4" />}
                                    </button>
                                </form>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    {/* FOOTER */}
                    <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-neutral-500">
                        <span>© {new Date().getFullYear()} Dresto</span>
                        <span className="flex items-center gap-1.5 md:hidden">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            Secure 256-bit
                        </span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}