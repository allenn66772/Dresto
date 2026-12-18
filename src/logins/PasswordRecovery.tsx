
import { useState, type FormEvent } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
    ArrowLeft,
    Mail,
    LockKeyhole,
    Eye,
    EyeOff,
    CheckCircle2,
    ShieldCheck,
} from "lucide-react";
import { useAuthStore } from "../features/auth/auth.store";



const PasswordRecovery = () => {
   const { resetToken } = useParams<{ resetToken: string }>();
    const navigate = useNavigate();

    const {
        requestForgotPassword,
        resetForgotPassword,
        isPasswordRecoveryLoading,
        error,
        clearError,
    } = useAuthStore();

    const isResetMode = Boolean(resetToken);

    const [email, setEmail] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [success, setSuccess] = useState(false);
    const [formError, setFormError] = useState("");

    const loading = isPasswordRecoveryLoading;

    // FORGOT PASSWORD
    const handleForgotPassword = async (
        e: FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        clearError();
        setFormError("");

        if (!email.trim()) {
            setFormError("Please enter your registered email address.");
            return;
        }

        try {
            await requestForgotPassword({
                email: email.trim(),
            });

            setSuccess(true);
        } catch {
            // Error is handled by the Zustand store.
        }
    };

    // RESET PASSWORD
    const handleResetPassword = async (
        e: FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        clearError();
        setFormError("");

        if (!resetToken) {
            setFormError("Password reset token is missing.");
            return;
        }

        if (newPassword.length < 8 || newPassword.length > 72) {
            setFormError(
                "Password must contain between 8 and 72 characters."
            );
            return;
        }

        if (newPassword !== confirmPassword) {
            setFormError("Passwords do not match.");
            return;
        }

        try {
            await resetForgotPassword(resetToken, {
                newPassword,
            });

            setSuccess(true);

            setTimeout(() => {
                navigate("/owner/login", {
                    replace: true,
                    state: { passwordReset: true },
                });
            }, 2000);
        } catch {
            // Error is handled by the Zustand store.
        }
    };

    const displayError = formError || error;

    return (
        <div className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-10">
            <div className="w-full max-w-md">

                {/* Back navigation */}
                <Link
                    to="/owner/login"
                    className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition mb-10"
                >
                    <ArrowLeft size={16} />
                    Back to login
                </Link>

                {/* Main card */}
                <div className="rounded-2xl border border-zinc-800 bg-zinc-950 p-7 sm:p-9 shadow-2xl">

                    {/* Icon */}
                    <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900">
                        {success ? (
                            <CheckCircle2 size={26} />
                        ) : isResetMode ? (
                            <ShieldCheck size={26} />
                        ) : (
                            <LockKeyhole size={26} />
                        )}
                    </div>

                    {/* Heading */}
                    <h1 className="text-2xl font-semibold tracking-tight">
                        {success
                            ? isResetMode
                                ? "Password updated!"
                                : "Check your inbox"
                            : isResetMode
                                ? "Create new password"
                                : "Forgot password?"
                        }
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-zinc-400">
                        {success
                            ? isResetMode
                                ? "Your password has been changed successfully. Redirecting you to login..."
                                : "If an account exists with this email, you'll receive a password reset link."
                            : isResetMode
                                ? "Choose a strong new password for your Dresto account."
                                : "No worries. Enter your registered email address and we'll send you a password reset link."
                        }
                    </p>

                    {/* FORGOT PASSWORD FORM */}
                    {!isResetMode && !success && (
                        <form
                            onSubmit={handleForgotPassword}
                            className="mt-8 space-y-5"
                        >
                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-medium text-zinc-300"
                                >
                                    Email address
                                </label>

                                <div className="relative">
                                    <Mail
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="you@example.com"
                                        autoComplete="email"
                                        required
                                        disabled={loading}
                                        className="w-full rounded-xl border border-zinc-800 bg-black py-3.5 pl-12 pr-4 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-zinc-500 disabled:opacity-50"
                                    />
                                </div>
                            </div>

                            {displayError && (
                                <div className="rounded-xl border border-red-900/50 bg-red-950/30 px-4 py-3 text-sm text-red-400">
                                    {displayError}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {loading
                                    ? "Sending reset link..."
                                    : "Send reset link"}
                            </button>
                        </form>
                    )}

                    {/* RESET PASSWORD FORM */}
                    {isResetMode && !success && (
                        <form
                            onSubmit={handleResetPassword}
                            className="mt-8 space-y-5"
                        >
                            {/* New password */}
                            <div>
                                <label
                                    htmlFor="newPassword"
                                    className="mb-2 block text-sm font-medium text-zinc-300"
                                >
                                    New password
                                </label>

                                <div className="relative">
                                    <LockKeyhole
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                                    />

                                    <input
                                        id="newPassword"
                                        type={showPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        placeholder="Enter new password"
                                        autoComplete="new-password"
                                        required
                                        minLength={8}
                                        maxLength={72}
                                        disabled={loading}
                                        className="w-full rounded-xl border border-zinc-800 bg-black py-3.5 pl-12 pr-12 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-zinc-500 disabled:opacity-50"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                                        aria-label={showPassword ? "Hide password" : "Show password"}
                                    >
                                        {showPassword
                                            ? <EyeOff size={18} />
                                            : <Eye size={18} />
                                        }
                                    </button>
                                </div>

                                <p className="mt-2 text-xs text-zinc-600">
                                    Use between 8 and 72 characters.
                                </p>
                            </div>

                            {/* Confirm password */}
                            <div>
                                <label
                                    htmlFor="confirmPassword"
                                    className="mb-2 block text-sm font-medium text-zinc-300"
                                >
                                    Confirm new password
                                </label>

                                <div className="relative">
                                    <LockKeyhole
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
                                    />

                                    <input
                                        id="confirmPassword"
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        placeholder="Confirm new password"
                                        autoComplete="new-password"
                                        required
                                        disabled={loading}
                                        className="w-full rounded-xl border border-zinc-800 bg-black py-3.5 pl-12 pr-12 text-sm text-white placeholder:text-zinc-600 outline-none transition focus:border-zinc-500 disabled:opacity-50"
                                    />

                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
                                        aria-label={showConfirmPassword ? "Hide password" : "Show password"}
                                    >
                                        {showConfirmPassword
                                            ? <EyeOff size={18} />
                                            : <Eye size={18} />
                                        }
                                    </button>
                                </div>
                            </div>

                            {displayError && (
                                <div className="rounded-xl border border-red-900/50 bg-red-950/30 px-4 py-3 text-sm text-red-400">
                                    {displayError}
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {loading
                                    ? "Updating password..."
                                    : "Reset password"}
                            </button>
                        </form>
                    )}

                    {/* Forgot password success state */}
                    {!isResetMode && success && (
                        <div className="mt-8 space-y-5">
                            <div className="rounded-xl border border-zinc-800 bg-black p-4">
                                <p className="text-sm font-medium text-white">
                                    Reset instructions sent
                                </p>

                                <p className="mt-1 break-all text-sm text-zinc-400">
                                    {email}
                                </p>
                            </div>

                            <button
                                onClick={() => {
                                    setSuccess(false);
                                    setEmail("");
                                    clearError();
                                    setFormError("");
                                }}
                                className="w-full rounded-xl border border-zinc-800 py-3 text-sm font-medium text-zinc-300 transition hover:border-zinc-600 hover:text-white"
                            >
                                Try another email
                            </button>
                        </div>
                    )}

                    {/* Footer */}
                    <div className="mt-8 border-t border-zinc-800 pt-6 text-center">
                        <p className="text-sm text-zinc-500">
                            Remember your password?{" "}
                            <Link
                                to="/owner/login"
                                className="font-medium text-white hover:underline"
                            >
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>

                <p className="mt-6 text-center text-xs text-zinc-600">
                    © {new Date().getFullYear()} Dresto. All rights reserved.
                </p>
            </div>
        </div>
    );
};

export default PasswordRecovery;
