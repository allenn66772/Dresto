
import { useEffect, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
    ArrowLeft,
    ArrowRight,
    Building2,
    CheckCircle2,
    Eye,
    EyeOff,
    Lock,
    Mail,
    Phone,
    ShieldCheck,
    User,
} from "lucide-react";
import { GoogleLogin } from "@react-oauth/google";
import type { CredentialResponse } from "@react-oauth/google";
import axios from "axios";

import { useAuthStore } from "../features/auth/auth.store";
import { useRestaurantStore } from "../store/restaurant.store";

import type {
    OwnerRegisterPayload,
    LoginPayload,
} from "../features/auth/auth.types";

type RegisterForm = OwnerRegisterPayload;

const emptyForm: RegisterForm = {
    name: "",
    business_name: "",
    email: "",
    phone: "",
    password: "",
    confirm_password: "",
};

const HotelOwnerAuthCard = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const isRegister = location.pathname === "/owner/register";

    const ownerRegister = useAuthStore((state) => state.ownerRegister);
    const ownerLogin = useAuthStore((state) => state.ownerLogin);
    const verifyOwnerOTP = useAuthStore((state) => state.verifyOwnerOTP);
    const googleOwnerAuth = useAuthStore((state) => state.googleOwnerAuth);

    const fetchRestaurants = useRestaurantStore(
        (state) => state.fetchRestaurants
    );

    const [formData, setFormData] = useState<RegisterForm>(emptyForm);

    const [otp, setOtp] = useState("");
    const [otpStep, setOtpStep] = useState(false);
    const [registeredEmail, setRegisteredEmail] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        const state = location.state as
            | { registrationMessage?: string }
            | null;

        setSuccess(state?.registrationMessage ?? "");
    }, [location.state]);

    const getErrorMessage = (err: unknown, fallback: string) => {
        if (axios.isAxiosError(err)) {
            return err.response?.data?.message || fallback;
        }

        if (err instanceof Error) {
            return err.message;
        }

        return fallback;
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));

        setError("");
    };

    // EMAIL/PASSWORD REGISTRATION
    const handleRegister = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (formData.password !== formData.confirm_password) {
            setError("Passwords do not match.");
            return;
        }

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        setLoading(true);

        try {
            const payload: OwnerRegisterPayload = {
                name: formData.name.trim(),
                business_name: formData.business_name.trim(),
                email: formData.email.trim().toLowerCase(),
                phone: formData.phone.trim(),
                password: formData.password,
                confirm_password: formData.confirm_password,
            };

            await ownerRegister(payload);

            setRegisteredEmail(payload.email);
            setOtp("");
            setOtpStep(true);

            setSuccess("Verification code sent to your email.");
        } catch (err: unknown) {
            setError(
                getErrorMessage(err, "Unable to register. Please try again.")
            );
        } finally {
            setLoading(false);
        }
    };

    // EMAIL OTP VERIFICATION
    const handleVerifyOTP = async (
        event: FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        setError("");
        setSuccess("");

        if (!/^\d{6}$/.test(otp)) {
            setError("Please enter a valid 6-digit OTP.");
            return;
        }

        setLoading(true);

        try {
            await verifyOwnerOTP({
                email: registeredEmail,
                otp,
            });

            setFormData(emptyForm);
            setOtp("");
            setOtpStep(false);

            navigate("/owner/login", {
                replace: true,
                state: {
                    registrationMessage:
                        "Your account has been verified successfully. Please sign in.",
                },
            });
        } catch (err: unknown) {
            setError(getErrorMessage(err, "OTP verification failed."));
        } finally {
            setLoading(false);
        }
    };

    const handleBackToRegister = () => {
        setOtpStep(false);
        setOtp("");
        setError("");
        setSuccess("");
    };

    // EMAIL/PASSWORD LOGIN
    const handleLogin = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const payload: LoginPayload = {
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
            };

            await ownerLogin(payload);
            await fetchRestaurants();

            navigate("/overview", { replace: true });
        } catch (err: unknown) {
            setError(
                getErrorMessage(err, "Unable to sign in. Please try again.")
            );
        } finally {
            setLoading(false);
        }
    };

    // GOOGLE LOGIN / REGISTRATION
    
const handleGoogleSuccess = async (
    credentialResponse: CredentialResponse
) => {
    if (!credentialResponse.credential) {
        setError("Google authentication failed. Please try again.");
        return;
    }

    setError("");
    setSuccess("");
    setLoading(true);

    try {
        const response = await googleOwnerAuth({
            credential: credentialResponse.credential,
        });

        if (!response.token || !response.owner) {
            throw new Error(
                response.message || "Google authentication failed."
            );
        }

        await fetchRestaurants();

        navigate("/overview", { replace: true });
    } catch (err: unknown) {
        setError(
            getErrorMessage(
                err,
                "Google sign-in failed. Please try again."
            )
        );
    } finally {
        setLoading(false);
    }
};


    const handleAuthSwitch = () => {
        setError("");
        setSuccess("");
        setOtp("");
        setOtpStep(false);
        setFormData(emptyForm);
        setShowPassword(false);
        setShowConfirmPassword(false);

        navigate(isRegister ? "/owner/login" : "/owner/register");
    };

    const inputClass =
        "w-full min-w-0 rounded-xl border border-white/15 bg-white/[0.04] py-3 pl-10 pr-9 text-sm text-white placeholder:text-neutral-600 outline-none transition-all focus:border-white/60 focus:bg-white/[0.07] focus:ring-2 focus:ring-white/10";

    const labelClass =
        "mb-1.5 block text-xs font-semibold tracking-wide text-neutral-300";

    const iconClass =
        "pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500";

    const buttonClass =
        "flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-50";

    const screenKey = otpStep
        ? "otp"
        : isRegister
            ? "register"
            : "login";

    return (
        <div className="flex min-h-dvh w-full items-center justify-center overflow-hidden bg-black px-3 py-3 text-white sm:px-6 sm:py-4">

            <div className="relative flex h-[calc(100dvh-24px)] max-h-[720px] min-h-0 w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/15 bg-black shadow-2xl shadow-white/[0.03] md:rounded-[2.5rem]">

                {/* BRAND PANEL */}
                <motion.div
                    initial={false}
                    animate={{
                        x: isRegister ? "100%" : "0%",
                    }}
                    transition={{
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute bottom-0 left-0 top-0 z-20 hidden w-1/2 flex-col justify-between overflow-hidden rounded-[2.5rem] bg-white p-8 text-black lg:p-12 md:flex"
                >
                    <div className="pointer-events-none absolute -left-20 top-1/3 h-64 w-64 rounded-full bg-neutral-300/60 blur-3xl" />

                    <div className="relative z-10">
                        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
                            Dresto / Owner Portal
                        </p>
                    </div>

                    <div className="relative z-10 my-auto py-6">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={screenKey}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <h1 className="text-4xl font-extrabold leading-tight tracking-tight lg:text-6xl">
                                    {otpStep ? (
                                        <>
                                            Verify your
                                            <br />
                                            <span className="text-neutral-400">
                                                identity.
                                            </span>
                                        </>
                                    ) : isRegister ? (
                                        <>
                                            Grow your
                                            <br />
                                            <span className="text-neutral-400">
                                                restaurant.
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            Manage your
                                            <br />
                                            <span className="text-neutral-400">
                                                restaurant.
                                            </span>
                                        </>
                                    )}
                                </h1>

                                <p className="mt-5 max-w-xs text-sm leading-relaxed text-neutral-600">
                                    {otpStep
                                        ? "Verify your email address to activate your Dresto owner account."
                                        : isRegister
                                            ? "Create your owner account and bring your restaurant operations together."
                                            : "Your restaurant operations, branches, menu and staff — all in one place."}
                                </p>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="relative z-10 flex items-center justify-between border-t border-black/10 pt-5 text-xs text-neutral-500">
                        <span>© {new Date().getFullYear()} Dresto</span>

                        <span className="flex items-center gap-2">
                            <ShieldCheck className="h-4 w-4" />
                            Secure account
                        </span>
                    </div>
                </motion.div>

                {/* FORM PANEL */}
                <motion.div
                    initial={false}
                    animate={{
                        x: isRegister ? "-100%" : "0%",
                    }}
                    transition={{
                        duration: 0.6,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="z-10 flex h-full min-h-0 w-full flex-col bg-black p-4 text-white sm:p-7 md:ml-[50%] md:w-1/2 md:p-8 max-md:!transform-none"
                >
                    {/* HEADER */}
                    <div className="flex shrink-0 items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-base font-black text-black">
                                D
                            </div>

                            <span className="text-lg font-bold tracking-tight">
                                Dresto
                            </span>
                        </div>

                        {!otpStep && (
                            <button
                                type="button"
                                onClick={handleAuthSwitch}
                                className="rounded-full border border-white/20 px-5 py-2 text-xs font-semibold text-white transition hover:bg-white hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                {isRegister ? "Sign in" : "Sign up"}
                            </button>
                        )}
                    </div>

                    {/* SCROLLABLE CONTENT */}
                    <div
                        className="hide-scrollbar flex min-h-0 flex-1 items-center justify-center overflow-y-auto overscroll-contain py-4"
                        style={{
                            scrollbarWidth: "none",
                            msOverflowStyle: "none",
                        }}
                    >
                        <div className="w-full max-w-md">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={screenKey}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    {/* OTP SCREEN */}
                                    {otpStep ? (
                                        <>
                                            <button
                                                type="button"
                                                onClick={handleBackToRegister}
                                                className="mb-5 flex items-center gap-2 text-xs font-medium text-neutral-400 transition hover:text-white"
                                            >
                                                <ArrowLeft className="h-4 w-4" />
                                                Back to registration
                                            </button>

                                            <div className="mb-6">
                                                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.05]">
                                                    <Mail className="h-5 w-5" />
                                                </div>

                                                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                                    Verify email
                                                </h2>

                                                <p className="mt-2 text-sm text-neutral-400">
                                                    Enter the six-digit code sent to:
                                                </p>

                                                <p className="mt-2 break-all text-sm font-semibold text-white">
                                                    {registeredEmail}
                                                </p>
                                            </div>

                                            {error && (
                                                <div
                                                    role="alert"
                                                    className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300"
                                                >
                                                    {error}
                                                </div>
                                            )}

                                            <form
                                                onSubmit={handleVerifyOTP}
                                                className="space-y-4"
                                            >
                                                <div>
                                                    <label
                                                        htmlFor="otp"
                                                        className={labelClass}
                                                    >
                                                        Verification code
                                                    </label>

                                                    <input
                                                        id="otp"
                                                        type="text"
                                                        inputMode="numeric"
                                                        autoComplete="one-time-code"
                                                        maxLength={6}
                                                        required
                                                        placeholder="000000"
                                                        value={otp}
                                                        onChange={(event) => {
                                                            setOtp(
                                                                event.target.value
                                                                    .replace(/\D/g, "")
                                                                    .slice(0, 6)
                                                            );
                                                            setError("");
                                                        }}
                                                        className="w-full rounded-xl border border-white/20 bg-white/[0.04] px-4 py-4 text-center text-2xl font-bold tracking-[0.7em] text-white outline-none focus:border-white focus:ring-2 focus:ring-white/10"
                                                    />

                                                    <p className="mt-2 text-xs text-neutral-500">
                                                        Your code expires in 5 minutes.
                                                    </p>
                                                </div>

                                                <button
                                                    type="submit"
                                                    disabled={loading || otp.length !== 6}
                                                    className={buttonClass}
                                                >
                                                    {loading ? "Verifying..." : "Verify email"}

                                                    {!loading && (
                                                        <CheckCircle2 className="h-4 w-4" />
                                                    )}
                                                </button>
                                            </form>

                                            <p className="mt-5 text-center text-xs text-neutral-500">
                                                Didn't receive the code? Check your spam folder.
                                            </p>
                                        </>
                                    ) : (
                                        <>
                                            {/* FORM HEADING */}
                                            <div className="mb-5">
                                                <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-neutral-500">
                                                    {isRegister ? "Get started" : "Welcome back"}
                                                </p>

                                                <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
                                                    {isRegister ? "Create account" : "Sign in"}
                                                </h2>

                                                <p className="mt-2 text-xs text-neutral-400">
                                                    {isRegister
                                                        ? "Create your Dresto owner account."
                                                        : "Enter your credentials to continue."}
                                                </p>
                                            </div>

                                            {success && (
                                                <div
                                                    role="status"
                                                    className="mb-4 rounded-xl border border-white/20 bg-white/[0.06] p-3 text-xs text-neutral-200"
                                                >
                                                    {success}
                                                </div>
                                            )}

                                            {error && (
                                                <div
                                                    role="alert"
                                                    className="mb-4 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-300"
                                                >
                                                    {error}
                                                </div>
                                            )}

                                            <form
                                                onSubmit={isRegister ? handleRegister : handleLogin}
                                                className="space-y-3.5"
                                            >
                                                {/* OWNER DETAILS */}
                                                {isRegister && (
                                                    <>
                                                        <div className="grid grid-cols-2 gap-3">
                                                            <div className="min-w-0">
                                                                <label
                                                                    htmlFor="name"
                                                                    className={labelClass}
                                                                >
                                                                    Owner name
                                                                </label>

                                                                <div className="relative">
                                                                    <User className={iconClass} />

                                                                    <input
                                                                        id="name"
                                                                        name="name"
                                                                        type="text"
                                                                        required
                                                                        minLength={2}
                                                                        maxLength={100}
                                                                        placeholder="Your name"
                                                                        value={formData.name}
                                                                        onChange={handleChange}
                                                                        className={inputClass}
                                                                        autoComplete="name"
                                                                    />
                                                                </div>
                                                            </div>

                                                            <div className="min-w-0">
                                                                <label
                                                                    htmlFor="business_name"
                                                                    className={labelClass}
                                                                >
                                                                    Business name
                                                                </label>

                                                                <div className="relative">
                                                                    <Building2 className={iconClass} />

                                                                    <input
                                                                        id="business_name"
                                                                        name="business_name"
                                                                        type="text"
                                                                        required
                                                                        minLength={2}
                                                                        maxLength={120}
                                                                        placeholder="Business name"
                                                                        value={formData.business_name}
                                                                        onChange={handleChange}
                                                                        className={inputClass}
                                                                        autoComplete="organization"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div>
                                                            <label
                                                                htmlFor="phone"
                                                                className={labelClass}
                                                            >
                                                                Phone number
                                                            </label>

                                                            <div className="relative">
                                                                <Phone className={iconClass} />

                                                                <input
                                                                    id="phone"
                                                                    name="phone"
                                                                    type="tel"
                                                                    required
                                                                    maxLength={15}
                                                                    placeholder="Enter phone number"
                                                                    value={formData.phone}
                                                                    onChange={handleChange}
                                                                    className={inputClass}
                                                                    autoComplete="tel"
                                                                />
                                                            </div>
                                                        </div>
                                                    </>
                                                )}

                                                {/* EMAIL */}
                                                <div>
                                                    <label
                                                        htmlFor="email"
                                                        className={labelClass}
                                                    >
                                                        Email address
                                                    </label>

                                                    <div className="relative">
                                                        <Mail className={iconClass} />

                                                        <input
                                                            id="email"
                                                            name="email"
                                                            type="email"
                                                            required
                                                            maxLength={254}
                                                            placeholder="Enter your email"
                                                            value={formData.email}
                                                            onChange={handleChange}
                                                            className={inputClass}
                                                            autoComplete="email"
                                                        />
                                                    </div>
                                                </div>

                                                {/* PASSWORD */}
                                                <div
                                                    className={
                                                        isRegister
                                                            ? "grid grid-cols-2 gap-3"
                                                            : "grid grid-cols-1"
                                                    }
                                                >
                                                    <div className="min-w-0">
                                                        <label
                                                            htmlFor="password"
                                                            className={labelClass}
                                                        >
                                                            Password
                                                        </label>

                                                        <div className="relative">
                                                            <Lock className={iconClass} />

                                                            <input
                                                                id="password"
                                                                name="password"
                                                                type={showPassword ? "text" : "password"}
                                                                required
                                                                minLength={8}
                                                                maxLength={72}
                                                                placeholder="••••••••"
                                                                value={formData.password}
                                                                onChange={handleChange}
                                                                className={inputClass}
                                                                autoComplete={
                                                                    isRegister
                                                                        ? "new-password"
                                                                        : "current-password"
                                                                }
                                                            />

                                                            <button
                                                                type="button"
                                                                onClick={() =>
                                                                    setShowPassword((previous) => !previous)
                                                                }
                                                                aria-label={
                                                                    showPassword
                                                                        ? "Hide password"
                                                                        : "Show password"
                                                                }
                                                                className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                                                            >
                                                                {showPassword ? (
                                                                    <EyeOff className="h-4 w-4" />
                                                                ) : (
                                                                    <Eye className="h-4 w-4" />
                                                                )}
                                                            </button>
                                                        </div>
                                                    </div>

                                                    {isRegister && (
                                                        <div className="min-w-0">
                                                            <label
                                                                htmlFor="confirm_password"
                                                                className={labelClass}
                                                            >
                                                                Confirm password
                                                            </label>

                                                            <div className="relative">
                                                                <Lock className={iconClass} />

                                                                <input
                                                                    id="confirm_password"
                                                                    name="confirm_password"
                                                                    type={
                                                                        showConfirmPassword
                                                                            ? "text"
                                                                            : "password"
                                                                    }
                                                                    required
                                                                    minLength={8}
                                                                    maxLength={72}
                                                                    placeholder="••••••••"
                                                                    value={formData.confirm_password}
                                                                    onChange={handleChange}
                                                                    className={inputClass}
                                                                    autoComplete="new-password"
                                                                />

                                                                <button
                                                                    type="button"
                                                                    onClick={() =>
                                                                        setShowConfirmPassword(
                                                                            (previous) => !previous
                                                                        )
                                                                    }
                                                                    aria-label={
                                                                        showConfirmPassword
                                                                            ? "Hide confirm password"
                                                                            : "Show confirm password"
                                                                    }
                                                                    className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-white"
                                                                >
                                                                    {showConfirmPassword ? (
                                                                        <EyeOff className="h-4 w-4" />
                                                                    ) : (
                                                                        <Eye className="h-4 w-4" />
                                                                    )}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {!isRegister && (
                                                        <div className="flex justify-end">
                                                            <Link
                                                                to="/forgot-password"
                                                                className="text-xs font-medium text-neutral-400 transition hover:text-white"
                                                            >
                                                                Forgot password?
                                                            </Link>
                                                        </div>
                                                    )}
                                                </div>

                                                {/* PASSWORD MATCH */}
                                                {isRegister &&
                                                    formData.confirm_password.length > 0 && (
                                                        <p
                                                            className={`text-xs ${
                                                                formData.password === formData.confirm_password
                                                                    ? "text-neutral-300"
                                                                    : "text-red-400"
                                                            }`}
                                                        >
                                                            {formData.password === formData.confirm_password
                                                                ? "Passwords match."
                                                                : "Passwords do not match."}
                                                        </p>
                                                    )}

                                                <button
                                                    type="submit"
                                                    disabled={loading}
                                                    className={`${buttonClass} mt-2`}
                                                >
                                                    {loading
                                                        ? "Please wait..."
                                                        : isRegister
                                                            ? "Create account"
                                                            : "Sign in"}

                                                    {!loading && (
                                                        <ArrowRight className="h-4 w-4" />
                                                    )}
                                                </button>
                                            </form>

                                            {/* GOOGLE LOGIN */}
                                            <div className="my-5 flex items-center gap-3">
                                                <div className="h-px flex-1 bg-white/10" />

                                                <span className="text-[10px] font-semibold uppercase tracking-widest text-neutral-500">
                                                    Or continue with
                                                </span>

                                                <div className="h-px flex-1 bg-white/10" />
                                            </div>

                                            <div className="flex justify-center">
                                                <GoogleLogin
                                                    onSuccess={handleGoogleSuccess}
                                                    onError={() => {
                                                        setError(
                                                            "Google sign-in failed. Please try again."
                                                        );
                                                    }}
                                                    theme="filled_black"
                                                    shape="pill"
                                                    size="large"
                                                    text="continue_with"
                                                    width="300"
                                                />
                                            </div>

                                            {loading && (
                                                <p className="mt-3 text-center text-xs text-neutral-500">
                                                    Please wait...
                                                </p>
                                            )}
                                        </>
                                    )}
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* FOOTER */}
                    <div className="flex shrink-0 items-center justify-between border-t border-white/10 pt-4 text-xs text-neutral-500">
                        <span>© {new Date().getFullYear()} Dresto</span>

                        <span className="flex items-center gap-1.5">
                            <ShieldCheck className="h-3.5 w-3.5" />
                            Secure access
                        </span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default HotelOwnerAuthCard;
