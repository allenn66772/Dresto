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
        localStorage.removeItem("dresto-auth");
        setMenuOpen(false);
        navigate("/owner/login");
    };

    return (
        <header className="sticky top-0 z-50 border-b border-white/15 bg-black">
            <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                {/* Logo */}
                <Link to="/" className="group flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-white text-base font-bold text-black">
                        D
                    </div>
                    <span className="text-lg font-bold tracking-tight text-white">
                        Dresto
                    </span>
                </Link>

                {/* Navigation Links */}
                <nav className="hidden items-center gap-7 text-sm font-medium text-neutral-400 md:flex">
                    <Link
                        to="/owner/dashboard"
                        className="transition-colors hover:text-white"
                    >
                        Dashboard
                    </Link>
                    <Link to="/about">
                        <button
                            type="button"
                            className="flex items-center gap-1 transition-colors hover:text-white"
                        >
                            About Us
                        </button>
                    </Link>
                    <Link
                        to="/select-plan"
                        className="transition-colors hover:text-white"
                    >
                        Subscription
                    </Link>
                    <Link to="/contactus">
                        <button
                            type="button"
                            className="flex items-center gap-1 transition-colors hover:text-white"
                        >
                            Contact Us
                        </button>
                    </Link>
                    <Link to="/how-it-works">
                        <button
                            type="button"
                            className="transition-colors hover:text-white"
                        >
                            How It Works
                        </button>
                    </Link>
                </nav>

                {/* Auth & CTA */}
                <div className="flex items-center gap-2.5">
                    {isLoggedIn ? (
                        <div className="relative" ref={dropdownRef}>
                            <button
                                type="button"
                                onClick={() => setMenuOpen((prev) => !prev)}
                                aria-expanded={menuOpen}
                                aria-label="User profile menu"
                                className="flex items-center gap-2 rounded-full border border-white/20 p-1 pr-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
                                    <User className="h-4 w-4" />
                                </span>
                                <span className="hidden max-w-[120px] truncate sm:inline">
                                    {displayName || "Profile"}
                                </span>
                                <ChevronDown
                                    className={`h-4 w-4 text-neutral-400 transition-transform ${menuOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {menuOpen && (
                                <div className="absolute right-0 mt-2 w-52 rounded-xl border border-white/20 bg-black py-1.5">
                                    {displayName && (
                                        <div className="border-b border-white/15 px-3.5 py-2">
                                            <p className="truncate text-sm font-semibold text-white">
                                                {displayName}
                                            </p>
                                            {"hotel_name" in user! && user.hotel_name && (
                                                <p className="truncate text-xs font-medium text-neutral-300">
                                                    {user.hotel_name}
                                                </p>
                                            )}
                                            {"email" in user! && user.email && (
                                                <p className="truncate text-xs text-neutral-500">
                                                    {user.email}
                                                </p>
                                            )}
                                        </div>
                                    )}

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        <span>Log out</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link
                            to="/owner/register"
                            className="rounded-lg border border-white/25 px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                        >
                            Sign In
                        </Link>
                    )}

                    {/* <button
                        type="button"
                        className="rounded-lg bg-white px-3.5 py-1.5 text-sm font-medium text-black transition-colors hover:bg-neutral-200"
                    >
                        Start Free Trial
                    </button> */}
                </div>
            </div>
        </header>
    );
}

export default Header;