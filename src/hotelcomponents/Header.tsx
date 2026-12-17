
import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, User, Store } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useAuthStore } from "../features/auth/auth.store";
import { useStaffAuthStore } from "../store/staffAuthStore";

function Header() {
    const navigate = useNavigate();

    const [menuOpen, setMenuOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Owner authentication
    const user = useAuthStore((state) => state.user);
    const ownerToken = useAuthStore((state) => state.token);
    const ownerStatus = useAuthStore((state) => state.status);
    const ownerLogout = useAuthStore((state) => state.logout);

    // Staff authentication
    const staff = useStaffAuthStore((state) => state.staff);
    const staffLogout = useStaffAuthStore((state) => state.logout);

    const staffToken = useStaffAuthStore((state) => state.token);
    const staffIsAuthenticated = useStaffAuthStore(
        (state) => state.isAuthenticated
    );

    const isStaffLoggedIn =
        Boolean(staffIsAuthenticated && staff && staffToken);

    const isOwnerLoggedIn =
        ownerStatus === "authenticated" && Boolean(ownerToken || user);

    const isLoggedIn = isStaffLoggedIn || isOwnerLoggedIn;

    // Staff takes priority if a staff session is active.
    const isStaff = isStaffLoggedIn;

    // Resolve display information.
    const displayName = isStaff
        ? staff?.username || "Staff"
        : user
            ? "owner_name" in user
                ? user.owner_name
                : user.name
            : "Profile";

    const restaurantName = isStaff
        ? staff?.restaurant_name
        : user && "hotel_name" in user
            ? user.hotel_name
            : undefined;

    const email =
        !isStaff && user && "email" in user
            ? user.email
            : undefined;

    // Close dropdown on outside click.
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

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside
            );
        };
    }, []);

    // Role-specific logout.
    const handleLogout = () => {
        if (isStaff) {
            staffLogout();

            // Clear only the staff session.
            sessionStorage.removeItem("dresto-staff-auth");

            setMenuOpen(false);
            navigate("/staff/login", { replace: true });
            return;
        }

        ownerLogout();

        localStorage.removeItem("dresto-auth");

        setMenuOpen(false);
        navigate("/owner/login", { replace: true });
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

                {/* Navigation */}
                <nav className="hidden items-center gap-7 text-sm font-medium text-neutral-400 md:flex">

                    {isStaff ? (
                        <>
                            <Link
                                to="/owner/dashboard"
                                className="transition-colors hover:text-white"
                            >
                                Dashboard
                            </Link>

                            <Link
                                to="/owner/menu"
                                className="transition-colors hover:text-white"
                            >
                                Menu
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                to="/owner/dashboard"
                                className="transition-colors hover:text-white"
                            >
                                Dashboard
                            </Link>

                            <Link
                                to="/about"
                                className="transition-colors hover:text-white"
                            >
                                About Us
                            </Link>

                            <Link
                                to="/select-plan"
                                className="transition-colors hover:text-white"
                            >
                                Subscription
                            </Link>

                            <Link
                                to="/contactus"
                                className="transition-colors hover:text-white"
                            >
                                Contact Us
                            </Link>

                            <Link
                                to="/how-it-works"
                                className="transition-colors hover:text-white"
                            >
                                How It Works
                            </Link>
                        </>
                    )}
                </nav>

                {/* Profile */}
                <div className="flex items-center gap-2.5">

                    {isLoggedIn ? (
                        <div
                            className="relative"
                            ref={dropdownRef}
                        >
                            <button
                                type="button"
                                onClick={() =>
                                    setMenuOpen((prev) => !prev)
                                }
                                aria-expanded={menuOpen}
                                aria-label="User profile menu"
                                className="flex items-center gap-2 rounded-full border border-white/20 p-1 pr-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                            >
                                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
                                    <User className="h-4 w-4" />
                                </span>

                                <span className="hidden max-w-[120px] truncate sm:inline">
                                    {displayName}
                                </span>

                                <ChevronDown
                                    className={`h-4 w-4 text-neutral-400 transition-transform ${
                                        menuOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {menuOpen && (
                                <div className="absolute right-0 mt-2 w-60 overflow-hidden rounded-xl border border-white/20 bg-black shadow-xl">

                                    {/* Profile details */}
                                    <div className="border-b border-white/15 px-4 py-3">

                                        <div className="flex items-center gap-2">
                                            <p className="truncate text-sm font-semibold text-white">
                                                {displayName}
                                            </p>

                                            <span className="rounded-full border border-white/20 px-2 py-0.5 text-[10px] font-semibold uppercase text-neutral-300">
                                                {isStaff ? "Staff" : "Owner"}
                                            </span>
                                        </div>

                                        {restaurantName && (
                                            <p className="mt-2 flex items-center gap-2 truncate text-xs text-neutral-400">
                                                <Store className="h-3.5 w-3.5 shrink-0" />
                                                {restaurantName}
                                            </p>
                                        )}

                                        {isStaff && staff?.location && (
                                            <p className="mt-1 truncate text-xs text-neutral-500">
                                                {staff.location}
                                            </p>
                                        )}

                                        {email && (
                                            <p className="mt-1 truncate text-xs text-neutral-500">
                                                {email}
                                            </p>
                                        )}
                                    </div>

                                    {/* Logout */}
                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-2.5 px-4 py-3 text-left text-sm font-medium text-neutral-300 transition-colors hover:bg-white/10 hover:text-white"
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
                </div>
            </div>
        </header>
    );
}

export default Header;
