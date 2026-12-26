import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut, User, Store } from "lucide-react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import { useAuthStore } from "../features/auth/auth.store";
import { useStaffAuthStore } from "../store/staffAuthStore";

// Elastic (overshoot) easing used by every interactive element in the header.
const ELASTIC =
    "transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] " +
    "hover:scale-[1.08] active:scale-90 motion-reduce:transform-none motion-reduce:transition-none";

const STAFF_LINKS = [
    { to: "/owner/dashboard", label: "Dashboard" },
    { to: "/owner/menu", label: "Menu" },
];

const OWNER_LINKS = [
    { to: "/overview", label: "Dashboard", requiresAuth:true },
    { to: "/about", label: "About Us" },
    { to: "/select-plan", label: "Subscription" },
    { to: "/contactus", label: "Contact Us" },
    { to: "/how-it-works", label: "How It Works" },
];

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

    const visibleLinks=OWNER_LINKS.filter((link)=>!link.requiresAuth || user)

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

    // const links = isStaff ? STAFF_LINKS : OWNER_LINKS;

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
            document.removeEventListener("mousedown", handleClickOutside);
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
        <>
            {/* Elastic pop-in for the profile dropdown */}
            <style>{`
                @keyframes dresto-pop {
                    0%   { opacity: 0; transform: scale(0.85) translateY(-8px); }
                    55%  { opacity: 1; transform: scale(1.04) translateY(2px); }
                    80%  { transform: scale(0.99) translateY(0); }
                    100% { transform: scale(1) translateY(0); }
                }
                .dresto-pop {
                    transform-origin: top right;
                    animation: dresto-pop 450ms cubic-bezier(0.34, 1.56, 0.64, 1) both;
                }
                @media (prefers-reduced-motion: reduce) {
                    .dresto-pop { animation: none; }
                }
            `}</style>

            {/*
                Outer wrapper: sticky, full width, transparent and click-through
                so page content shows around the floating pill.
                pt-4 gives the gap from the top of the viewport.
            */}
            <header className="pointer-events-none sticky top-0 z-50 px-4 pt-4 bg-black">
                {/* Floating pill, centered */}
                <div className="pointer-events-auto mx-auto flex h-14 w-full max-w-5xl items-center justify-between rounded-full border border-white/15 bg-zinc-900 pl-3 pr-2 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xl">

                    {/* Logo */}
                    <Link
                        to="/"
                        className={`flex items-center gap-2 rounded-full py-1 pl-1 pr-3 ${ELASTIC}`}
                    >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-red-700  text-base font-bold text-black">
                            D
                        </div>

                        <span className="text-lg font-bold tracking-tight text-white">
                            Dresto
                        </span>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden items-center gap-1 text-sm font-medium md:flex">
                        {visibleLinks.map((link) => (
                            <NavLink
                                key={link.label}
                                to={link.to}
                                className={({ isActive }) =>
                                    `rounded-full px-3.5 py-1.5 ${ELASTIC} ${
                                        isActive
                                            ? "bg-white/15 text-white"
                                            : "text-neutral-400 hover:bg-white/10 hover:text-white"
                                    }`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Profile */}
                    <div className="flex items-center gap-2.5">
                        {isLoggedIn ? (
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    type="button"
                                    onClick={() => setMenuOpen((prev) => !prev)}
                                    aria-expanded={menuOpen}
                                    aria-haspopup="menu"
                                    aria-label="User profile menu"
                                    className={`flex items-center gap-2 rounded-full border border-white/20 p-1 pr-2.5 text-sm font-medium text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white ${ELASTIC}`}
                                >
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-700 text-black">
                                        <User className="h-4 w-4" />
                                    </span>

                                    <span className="hidden max-w-[120px] truncate sm:inline">
                                        {displayName}
                                    </span>

                                    <ChevronDown
                                        className={`h-4 w-4 text-neutral-400 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                                            menuOpen ? "rotate-180" : ""
                                        }`}
                                    />
                                </button>

                                {menuOpen && (
                                    <div
                                        role="menu"
                                        className="dresto-pop absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-white/20 bg-black shadow-2xl"
                                    >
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
                                        <div className="p-1.5">
                                            <button
                                                type="button"
                                                role="menuitem"
                                                onClick={handleLogout}
                                                className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-neutral-300 hover:bg-white/10 hover:text-white ${ELASTIC}`}
                                            >
                                                <LogOut className="h-4 w-4" />
                                                <span>Log out</span>
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <Link
                                to="/owner/register"
                                className={`rounded-full bg-white px-4 py-2 text-sm font-semibold text-black hover:bg-neutral-200 ${ELASTIC}`}
                            >
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </header>
        </>
    );
}

export default Header;