
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useStaffAuthStore } from "../store/staffAuthStore";

const StaffLogin = () => {
    const navigate = useNavigate();

    const {
        login,
        loading,
        error,
        clearError,
    } = useStaffAuthStore();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        clearError();

        try {
            await login({
                username: username.trim(),
                password,
            });

            navigate("/overview", { replace: true });
        } catch {
            // Error is already handled by the Zustand store.
        }
    };

    return (
        <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080808] px-5 py-10 text-white">

            {/* Background effects */}
            <div className="pointer-events-none absolute inset-0">

                <div className="absolute -left-40 -top-40 h-[500px] w-[500px] rounded-full bg-white/[0.06] blur-[130px]" />

                <div className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-neutral-500/[0.10] blur-[130px]" />

                <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/[0.025] blur-[100px]" />

                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.15) 1px, transparent 1px)",
                        backgroundSize: "55px 55px",
                        maskImage:
                            "radial-gradient(ellipse at center, black 20%, transparent 80%)",
                    }}
                />

                <div className="absolute left-1/2 top-0 h-px w-[60%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </div>

            {/* Login content */}
            <div className="relative z-10 w-full max-w-md">

                {/* Brand */}
                <div className="mb-10 text-center">
                    <div className="relative mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br from-white to-neutral-300 text-black shadow-[0_0_50px_rgba(255,255,255,0.12)]">
                        <span className="text-3xl font-black">D</span>
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight">
                        Dresto<span className="text-neutral-500">.</span>
                    </h1>

                    <p className="mt-2 text-sm tracking-wide text-neutral-500">
                        Restaurant staff portal
                    </p>
                </div>

                {/* Login card */}
                <div className="rounded-3xl border border-white/[0.12] bg-white/[0.045] p-7 shadow-[0_25px_100px_rgba(0,0,0,0.7)] backdrop-blur-2xl sm:p-9">

                    {/* Heading */}
                    <div className="mb-8">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-neutral-500">
                            Staff Access
                        </p>

                        <h2 className="text-2xl font-semibold tracking-tight">
                            Welcome back
                        </h2>

                        <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                            Sign in to access your restaurant dashboard and manage daily operations.
                        </p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">

                        {/* Username */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-neutral-300">
                                Username
                            </label>

                            <input
                                type="text"
                                value={username}
                                onChange={(e) => {
                                    setUsername(e.target.value);
                                    if (error) clearError();
                                }}
                                placeholder="Enter your username"
                                autoComplete="username"
                                required
                                disabled={loading}
                                className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3.5 text-sm text-white outline-none transition-all placeholder:text-neutral-600 hover:border-white/20 focus:border-white/50 focus:bg-black/70 focus:ring-2 focus:ring-white/10 disabled:opacity-50"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="mb-2 block text-sm font-medium text-neutral-300">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        if (error) clearError();
                                    }}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    disabled={loading}
                                    className="w-full rounded-xl border border-white/10 bg-black/50 px-4 py-3.5 pr-20 text-sm text-white outline-none transition-all placeholder:text-neutral-600 hover:border-white/20 focus:border-white/50 focus:bg-black/70 focus:ring-2 focus:ring-white/10 disabled:opacity-50"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-medium text-neutral-500 transition hover:text-white"
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>
                        </div>

                        {/* Error */}
                        {error && (
                            <div
                                role="alert"
                                className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400"
                            >
                                {error}
                            </div>
                        )}

                        {/* Login button */}
                        <button
                            type="submit"
                            disabled={loading || !username.trim() || !password}
                            className="group flex w-full items-center justify-center gap-3 rounded-xl bg-white py-4 text-sm font-bold text-black shadow-lg shadow-white/5 transition-all duration-300 hover:-translate-y-0.5 hover:bg-neutral-200 hover:shadow-white/10 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                        >
                            {loading ? (
                                <>
                                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign in to Dresto
                                    <span className="transition-transform duration-300 group-hover:translate-x-1">
                                        →
                                    </span>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Footer inside card */}
                    <div className="mt-8 border-t border-white/[0.08] pt-6 text-center">
                        <p className="text-xs leading-relaxed text-neutral-500">
                            Having trouble accessing your account?
                            <br />
                            Contact your restaurant owner or manager.
                        </p>
                    </div>
                </div>

                {/* Bottom footer */}
                <div className="mt-8 text-center">
                    <p className="text-xs tracking-wide text-neutral-600">
                        © {new Date().getFullYear()} Dresto. All rights reserved.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default StaffLogin;
