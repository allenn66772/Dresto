import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../features/auth/auth.store";

function Header() {
    const navigate = useNavigate();
    const [menuOpen, setMenuOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const user = useAuthStore((state) => state.user);
    const token = useAuthStore((state) => state.token);
    const status = useAuthStore((state) => state.status);
    const logout = useAuthStore((state) => state.logout);

    // Safely resolve display name across HotelOwner (owner_name) and Customer/Admin (name)
    const displayName = user
        ? "owner_name" in user
            ? user.owner_name
            : user.name
        : "";

    const isLoggedIn = status === "authenticated" && Boolean(token || user);

    // Close profile dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target as Node)
            ) {
                setMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleLogout = () => {
        logout();
        // localStorage.removeItem("craveos-auth");
        localStorage.removeItem("dresto-auth");
        setMenuOpen(false);
        navigate("/owner/login");
    };

    return (
        <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link to="/" className="group flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#148873] text-xl font-bold text-white shadow-sm">
                        D
                    </div>
                    <span className="text-xl font-bold tracking-tight text-slate-900">
                        Dresto
                    </span>
                </Link>

                {/* Navigation Links */}
                <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
                    <Link
                        to="/owner/dashboard"
                        className="transition-colors hover:text-slate-900"
                    >
                        Dashboard
                    </Link>
                    <button
                        type="button"
                        className="flex items-center gap-1 transition-colors hover:text-slate-900"
                    >
                        Solutions <ChevronDown className="h-4 w-4 text-slate-400" />
                    </button>
                    <Link
                        to="/select-plan"
                        className="transition-colors hover:text-slate-900"
                    >
                        Pricing
                    </Link>
                    <button
                        type="button"
                        className="flex items-center gap-1 transition-colors hover:text-slate-900"
                    >
                        Resources <ChevronDown className="h-4 w-4 text-slate-400" />
                    </button>
                    <a
                        href="#testimonials"
                        className="transition-colors hover:text-slate-900"
                    >
                        Testimonials
                    </a>
                </nav>

                {/* Auth & CTA */}
                <div className="flex items-center gap-3">
                    {isLoggedIn ? (
                        <div className="relative" ref={dropdownRef}>
                            <button
                                type="button"
                                onClick={() => setMenuOpen((prev) => !prev)}
                                aria-expanded={menuOpen}
                                aria-label="User profile menu"
                                className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 p-1.5 pr-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100"
                            >
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#148873] text-white">
                                    <User className="h-4 w-4" />
                                </span>
                                <span className="hidden max-w-[120px] truncate sm:inline">
                                    {displayName || "Profile"}
                                </span>
                                <ChevronDown
                                    className={`h-4 w-4 text-slate-400 transition-transform ${
                                        menuOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {menuOpen && (
                                <div className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg">
                                    {displayName && (
                                        <div className="border-b border-slate-100 px-3.5 py-2">
                                            <p className="truncate text-sm font-semibold text-slate-900">
                                                {displayName}
                                            </p>
                                            {"hotel_name" in user! && user.hotel_name && (
                                                <p className="truncate text-xs font-medium text-[#148873]">
                                                    {user.hotel_name}
                                                </p>
                                            )}
                                            {"email" in user! && user.email && (
                                                <p className="truncate text-xs text-slate-500">
                                                    {user.email}
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-sm font-medium text-rose-600 transition-colors hover:bg-rose-50"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        <span>Logout</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link
                            to="/owner/register"
                            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                        >
                            Sign In
                        </Link>
                    )}

                    <button
                        type="button"
                        className="rounded-lg bg-[#148873] px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-[#10705e]"
                    >
                        Start Free Trial
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;