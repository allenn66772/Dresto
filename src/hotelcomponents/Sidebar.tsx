import React, { useEffect, useState } from "react";
import {
    LayoutDashboard,
    GitBranch,
    MessageSquareWarning,
    Star,
    UtensilsCrossed,
    Menu as MenuIcon,
    X,
    LogOut,
    Store,
    Users,
    Table2,
    PanelLeftClose,
    PanelLeftOpen,
} from "lucide-react";

import {
    useNavigate,
    useLocation,
} from "react-router-dom";

import { useRestaurantStore } from "../store/restaurant.store";
import { useAuthStore } from "../features/auth/auth.store";
import { useStaffAuthStore } from "../store/staffAuthStore";

export type SidebarTab =
    | "overview"
    | "branches"
    | "complaints"
    | "table"
    | "staff"
    | "reviews"
    | "requests"
    | "menu";


type UserRole = "owner" | "staff";

interface SidebarProps {
    activeTab?: SidebarTab;
    onSelectTab?: (tab: SidebarTab) => void;
    restaurantName?: string;
    complaintsCount?: number;

}

interface NavItem {
    id: SidebarTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    path?: string;
    roles: UserRole[];
}

const COLLAPSE_KEY = "dresto-sidebar-collapsed";

export const Sidebar: React.FC<SidebarProps> = ({
    onSelectTab,
    restaurantName = "Dresto",
    complaintsCount = 0,

}) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const logout = useAuthStore((state) => state.logout)
    const staffLogout=useStaffAuthStore((state)=>state.logout)
   

    // Desktop collapsed state (remembered between visits).
    const [collapsed, setCollapsed] = useState<boolean>(() => {
        try {
            return localStorage.getItem(COLLAPSE_KEY) === "true";
        } catch {
            return false;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(COLLAPSE_KEY, String(collapsed));
        } catch {
            // Storage unavailable; ignore.
        }
    }, [collapsed]);

    const navigate = useNavigate();
    const location = useLocation();

    // Restaurant store
    const selectedRestaurant = useRestaurantStore(
        (state) => state.selectedRestaurant
    );

    const handleLogout = () => {
        if(isStaff){
            staffLogout()
            sessionStorage.removeItem("dresto-staff-auth")
            navigate("/staff/login")

        }


        logout()
        localStorage.removeItem("dresto-auth")
        navigate("/owner/login")
    }

    // Owner authentication store
    const owner = useAuthStore((state) => state.user);

    // Staff authentication store
    const staff = useStaffAuthStore((state) => state.staff);
    const staffAuthenticated = useStaffAuthStore(
        (state) => state.isAuthenticated
    );

    // Determine currently authenticated user.
    // Staff takes priority if a staff session is active.
    const isStaff = staffAuthenticated && !!staff;

    const role: UserRole | undefined = isStaff
        ? "staff"
        : owner
            ? (owner.role as UserRole)
            : undefined;

    const displayName = isStaff
        ? staff?.username ?? "Staff"
        : owner
            ? "owner_name" in owner
                ? owner.owner_name
                : owner.name
            : "User";

    const currentRestaurantName = isStaff
        ? staff?.restaurant_name || restaurantName
        : "Dresto";

    // Active navigation item
    const getActiveTab = (): SidebarTab | null => {
        const currentPath =
            location.pathname.replace(/\/+$/, "") || "/";

        if (currentPath === "/overview") return "overview";

        if (currentPath === "/list/branches") return "branches";

        if (
            currentPath === "/owner/tables" ||
            currentPath === "/staff/tables"
        ) {
            return "table";
        }

        if (currentPath === "/complaints") return "complaints";

        if (currentPath === "/reviews") return "reviews";

        if (currentPath === "/owner/staff") return "staff";

        if (
            currentPath === "/owner/menu" ||
            currentPath.startsWith("/owner/menu/")
        ) {
            return "menu";
        }

        if (
            currentPath === "/staff/menu" ||
            currentPath.startsWith("/staff/menu/")
        ) {
            return "menu";
        }

        return null;
    };

    const activeItem = getActiveTab();

    // Navigation items
    const navItems: NavItem[] = [
        {
            id: "overview",
            label: "Overview",
            icon: LayoutDashboard,
            path: "/overview",
            roles: ["staff", "owner"],
        },
        {
            id: "branches",
            label: "Branches",
            icon: GitBranch,
            path: "/list/branches",
            roles: ["owner"],
        },
        {
            id: "table",
            label: "Tables",
            icon: Table2,
            path: isStaff ? "/owner/tables" : "/owner/tables",
            roles: ["owner", "staff"],
        },
        {
            id: "complaints",
            label: "Customer Complaints",
            icon: MessageSquareWarning,
            badge: complaintsCount > 0 ? complaintsCount : undefined,
            path: "/complaints",
            roles: ["owner", "staff"],
        },
        {
            id: "reviews",
            label: "Reviews",
            icon: Star,
            path: "/reviews",
            roles: ["owner"],
        },
        {
            id: "staff",
            label: "Staff",
            icon: Users,
            path: "/owner/staff",
            roles: ["owner","staff"],
        },
        {
            id: "menu",
            label: "Menu",
            icon: UtensilsCrossed,
            path: isStaff
                ? staff?.branch_id
                    ? `/owner/menu/${staff.branch_id}`
                    : undefined
                : selectedRestaurant
                    ? `/owner/menu/${selectedRestaurant.id}`
                    : undefined,
            roles: ["owner", "staff"],
        },
        {
            id: "requests",
            label: "Customer Requests",
            icon: UtensilsCrossed,
            path: "/customer/request",
            roles: ["staff"],
        },
    ];

    // Filter navigation based on authenticated user's role
    const visibleNavItems = navItems.filter((item) =>
        role ? item.roles.includes(role) : false
    );

    const handleSelect = (item: NavItem) => {
        if (!item.path) return;

        onSelectTab?.(item.id);
        navigate(item.path);
        setMobileOpen(false);
    };

    // isCollapsed is only ever true for the desktop sidebar.
    const renderNavContent = (isCollapsed: boolean) => (
        <div className="flex h-159 flex-col overflow-hidden rounded-[2.5rem] border border-white/15 bg-zinc-900">
            <div className="flex min-h-0 flex-1 flex-col">

                {/* Mobile close button */}
                <div className="flex shrink-0 justify-end px-3 pt-3 lg:hidden">
                    <button
                        type="button"
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg p-1.5 text-neutral-400 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                        aria-label="Close sidebar"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Desktop collapse / expand toggle */}
                <div
                    className={`hidden shrink-0 px-3 pt-3 lg:flex ${isCollapsed ? "justify-center" : "justify-end"
                        }`}
                >
                    <button
                        type="button"
                        onClick={() => setCollapsed((prev) => !prev)}
                        aria-label={
                            isCollapsed ? "Expand sidebar" : "Collapse sidebar"
                        }
                        aria-expanded={!isCollapsed}
                        title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                        className="rounded-full border border-white/20 p-2 text-neutral-300 transition-colors hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        {isCollapsed ? (
                            <PanelLeftOpen className="h-5 w-5" />
                        ) : (
                            <PanelLeftClose className="h-5 w-5" />
                        )}
                    </button>
                </div>

                {/* Navigation */}
                <nav
                    className="mt-4 flex-1 space-y-1 overflow-y-auto overflow-x-hidden px-3 pb-3"
                    aria-label="Sidebar Navigation"
                >
                    {visibleNavItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeItem === item.id;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => handleSelect(item)}
                                disabled={!item.path}
                                aria-current={isActive ? "page" : undefined}
                                aria-label={isCollapsed ? item.label : undefined}
                                title={isCollapsed ? item.label : undefined}
                                className={`group relative flex w-full items-center rounded-full py-3 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black disabled:cursor-not-allowed disabled:opacity-40 ${isCollapsed
                                        ? "justify-center px-0"
                                        : "justify-between px-3.5"
                                    } ${isActive
                                        ? "bg-white text-black"
                                        : "text-white hover:bg-white/10 hover:text-white"
                                    }`}
                            >
                                <span className="flex items-center gap-3">
                                    <Icon
                                        className={`h-5 w-5 shrink-0 transition-colors ${isActive
                                                ? "text-black"
                                                : "text-white"
                                            }`}
                                    />

                                    {!isCollapsed && (
                                        <span className="whitespace-nowrap">
                                            {item.label}
                                        </span>
                                    )}
                                </span>

                                {item.badge !== undefined &&
                                    (isCollapsed ? (
                                        <span
                                            className={`absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full ring-2 ${isActive
                                                    ? "bg-black ring-white"
                                                    : "bg-white ring-black"
                                                }`}
                                        />
                                    ) : (
                                        <span
                                            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${isActive
                                                    ? "bg-black text-white"
                                                    : "bg-white text-black"
                                                }`}
                                        >
                                            {item.badge}
                                        </span>
                                    ))}
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* Footer */}
            <div className="shrink-0 border-t border-white/15 p-3">
                <div
                    className={`flex items-center gap-3 overflow-hidden py-3 ${isCollapsed ? "justify-center px-0" : "px-2"
                        }`}
                    title={isCollapsed ? displayName : undefined}
                >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black">
                        <Store className="h-5 w-5" />
                    </div>

                    {!isCollapsed && (
                        <div className="min-w-0 truncate">
                            <p className="truncate text-sm font-semibold text-white">
                                {displayName}
                            </p>

                            <p className="text-xs capitalize text-neutral-400">
                                {role ?? "User"} portal
                            </p>
                        </div>
                    )}
                </div>

                <button
                    type="button"
                    onClick={handleLogout}
                    aria-label={isCollapsed ? "Log out" : undefined}
                    title={isCollapsed ? "Log out" : undefined}
                    className="mt-1 flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-3.5 py-3 text-sm font-medium text-white transition-colors hover:bg-white hover:text-black focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black bg-red-700"
                >
                    <LogOut className="h-5 w-5 shrink-0" />
                    {!isCollapsed && <span>Log out</span>}
                </button>
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Top Bar */}
            <div className="flex items-center justify-between border-b border-white/15 bg-black px-4 py-3 lg:hidden">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-black">
                        <Store className="h-4 w-4" />
                    </div>

                    <span className="text-sm font-semibold text-white">
                        {currentRestaurantName}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={() => setMobileOpen(true)}
                    className="rounded-lg border border-white/20 p-2 text-white transition-colors hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label="Open sidebar"
                >
                    <MenuIcon className="h-5 w-5" />
                </button>
            </div>

            {/* Mobile Backdrop */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Mobile Sidebar (always full width) */}
            <aside
                className={`fixed inset-y-3 left-3 z-50 w-72 transform transition-transform duration-200 ease-in-out lg:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-[120%]"
                    }`}
            >
                {renderNavContent(false)}
            </aside>

            {/* Desktop Sidebar (collapsible) */}
            <aside
                className={`sticky top-0 hidden h-screen shrink-0 bg-black p-4 transition-[width] duration-300 ease-in-out lg:block ${collapsed ? "w-28" : "w-80"
                    }`}
            >
                {renderNavContent(collapsed)}
            </aside>
        </>
    );
};

export default Sidebar;
