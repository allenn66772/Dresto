import React, { useState } from "react";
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
    PersonStandingIcon,
    Table,
    Table2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useRestaurantStore } from "../features/restuarant/restaurant.store";

export type SidebarTab =
    | "overview"
    | "branches"
    | "complaints"
    | "table"
    | "staff"
    | "reviews"
    | "menu";

interface SidebarProps {
    activeTab: SidebarTab;
    onSelectTab: (tab: SidebarTab) => void;
    restaurantName?: string;
    complaintsCount?: number;
    onLogout?: () => void;
}

interface NavItem {
    id: SidebarTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    path?: string;
}

/* ------------------------------------------------------------------ */
/*  Glassmorphism tokens                                               */
/*  Aurora backdrop · frosted panel · translucent keys · lit edges     */
/* ------------------------------------------------------------------ */

// Colourful backdrop so the blur has something to refract
const auroraStyle: React.CSSProperties = {
    background:
        "linear-gradient(160deg, #07080f 0%, #120f26 50%, #1c1232 100%)",
};

// Large frosted panel
const panelGlass: React.CSSProperties = {
    background:
        "linear-gradient(145deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 100%)",
    backdropFilter: "blur(24px) saturate(160%)",
    WebkitBackdropFilter: "blur(24px) saturate(160%)",
    border: "1px solid rgba(255,255,255,0.18)",
    boxShadow:
        "0 12px 40px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.35), inset 0 -1px 0 rgba(255,255,255,0.06)",
};

// Resting nav item
const itemGlass: React.CSSProperties = {
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(10px)",
    WebkitBackdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.10)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.12)",
};

// Active nav item: brighter, champagne-gold glass with a soft glow
const itemActiveGlass: React.CSSProperties = {
    background:
        "linear-gradient(135deg, rgba(240,214,160,0.32) 0%, rgba(212,175,106,0.08) 100%)",
    backdropFilter: "blur(14px) saturate(180%)",
    WebkitBackdropFilter: "blur(14px) saturate(180%)",
    border: "1px solid rgba(240,214,160,0.55)",
    boxShadow:
        "0 8px 24px rgba(212,175,106,0.25), inset 0 1px 0 rgba(255,255,255,0.45)",
};

const badgeGlass: React.CSSProperties = {
    background: "rgba(244,63,94,0.30)",
    border: "1px solid rgba(251,113,133,0.55)",
    boxShadow: "0 0 12px rgba(244,63,94,0.40), inset 0 1px 0 rgba(255,255,255,0.3)",
};

const badgeActiveGlass: React.CSSProperties = {
    background: "rgba(255,255,255,0.28)",
    border: "1px solid rgba(255,255,255,0.55)",
    boxShadow: "inset 0 1px 0 rgba(255,255,255,0.5)",
};

const logoGlass: React.CSSProperties = {
    background:
        "linear-gradient(135deg, #f6e4b4 0%, #d4af6a 55%, #a8843d 100%)",
    border: "1px solid rgba(255,255,255,0.5)",
    boxShadow:
        "0 6px 16px rgba(212,175,106,0.40), inset 0 1px 0 rgba(255,255,255,0.6)",
};

export const Sidebar: React.FC<SidebarProps> = ({
    activeTab,
    onSelectTab,
    restaurantName = "Grand Horizon",
    complaintsCount = 0,
    onLogout,
}) => {
    const [mobileOpen, setMobileOpen] = useState(false);
    const selectedRestaurant = useRestaurantStore((state) => state.selectedRestaurant);
    console.log("Selected restaurant:", selectedRestaurant);

    const navItems: NavItem[] = [
        {
            id: "overview",
            label: "Overview",
            icon: LayoutDashboard,
            path: "/overview",
        },
        {
            id: "branches",
            label: "Branches",
            icon: GitBranch,
            path: "/list/branches",
        },
        {
            id:"table",
            label:"Tables",
            icon:Table2,
            path:"/owner/tables"
        },
        {
            id: "complaints",
            label: "Customer Complaints",
            icon: MessageSquareWarning,
            badge: complaintsCount > 0 ? complaintsCount : undefined,
            path: "/complaints",
        },
        {
            id: "reviews",
            label: "Review",
            icon: Star,
            path: "/reviews",
        },
        {
            id:"staff",
            label:"Staff",
            icon:PersonStandingIcon,
            path:""

        },
        {
            id: "menu",
            label: "Menu",
            icon: UtensilsCrossed,
            path: selectedRestaurant
                ? `/menu/${selectedRestaurant.id}`
                : undefined,
        }
    ];

    const navigate = useNavigate();

    const handleSelect = (item: NavItem) => {
        onSelectTab(item.id);
        if (item.path) navigate(item.path);
        setMobileOpen(false);
    };

    const renderNavContent = () => (
        <div
            className="relative h-full min-h-screen overflow-hidden p-3"
            style={auroraStyle}
        >
            {/* Aurora orbs */}
            <span
                aria-hidden
                className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-[#d4af6a]/35 blur-3xl"
            />
            <span
                aria-hidden
                className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-[#7c5cff]/35 blur-3xl"
            />
            <span
                aria-hidden
                className="pointer-events-none absolute -bottom-20 left-0 h-72 w-72 rounded-full bg-[#c2527a]/30 blur-3xl"
            />

            {/* Frosted panel */}
            <div
                className="relative flex h-full min-h-[calc(100vh-1.5rem)] flex-col justify-between rounded-3xl"
                style={panelGlass}
            >
                <div>
                    {/* Brand / Restaurant Header */}
                    <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
                        <div className="flex items-center gap-3 overflow-hidden">
                            <div
                                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#2a1d08]"
                                style={logoGlass}
                            >
                                <Store className="h-5 w-5" />
                            </div>
                            <div className="truncate">
                                <p className="truncate text-sm font-semibold text-white">
                                    {restaurantName}
                                </p>
                                <p className="text-xs text-white/60">Owner Portal</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => setMobileOpen(false)}
                            className="rounded-lg p-1.5 text-white/70 transition-colors hover:bg-white/15 hover:text-white lg:hidden"
                            aria-label="Close sidebar"
                        >
                            <X className="h-5 w-5" />
                        </button>
                    </div>

                    {/* Navigation Links */}
                    <nav className="mt-5 space-y-2 px-3" aria-label="Sidebar Navigation">
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeTab === item.id;

                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => handleSelect(item)}
                                    aria-current={isActive ? "page" : undefined}
                                    style={isActive ? itemActiveGlass : itemGlass}
                                    className={`group flex w-full items-center justify-between rounded-2xl px-3.5 py-3 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${isActive
                                        ? "text-white"
                                        : "text-white/75 hover:-translate-y-0.5 hover:bg-white/15 hover:text-white"
                                        }`}
                                >
                                    <span className="flex items-center gap-3">
                                        <Icon
                                            className={`h-5 w-5 shrink-0 transition-colors ${isActive
                                                ? "text-white"
                                                : "text-white/60 group-hover:text-white"
                                                }`}
                                        />
                                        <span>{item.label}</span>
                                    </span>

                                    {item.badge !== undefined && (
                                        <span
                                            className="rounded-full px-2 py-0.5 text-xs font-semibold text-white"
                                            style={isActive ? badgeActiveGlass : badgeGlass}
                                        >
                                            {item.badge}
                                        </span>
                                    )}
                                </button>
                            );
                        })}
                    </nav>
                </div>

                {/* Footer / Logout */}
                {onLogout && (
                    <div className="border-t border-white/10 p-3">
                        <button
                            type="button"
                            onClick={onLogout}
                            className="flex w-full items-center gap-3 rounded-2xl border border-transparent px-3.5 py-3 text-sm font-medium text-white/75 transition-all hover:border-rose-300/40 hover:bg-rose-400/20 hover:text-rose-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                        >
                            <LogOut className="h-5 w-5 shrink-0" />
                            <span>Logout</span>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <>
            {/* Mobile Top Bar */}
            <div
                className="flex items-center justify-between px-4 py-3 lg:hidden"
                style={{
                    ...auroraStyle,
                    borderBottom: "1px solid rgba(255,255,255,0.15)",
                }}
            >
                <div className="flex items-center gap-2.5">
                    <div
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-[#2a1d08]"
                        style={logoGlass}
                    >
                        <Store className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-semibold text-white">
                        {restaurantName}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={() => setMobileOpen(true)}
                    style={itemGlass}
                    className="rounded-lg p-2 text-white hover:bg-white/15"
                    aria-label="Open sidebar"
                >
                    <MenuIcon className="h-5 w-5" />
                </button>
            </div>

            {/* Mobile Drawer Backdrop */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-sm lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Mobile Slide-Over Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-72 transform transition-transform duration-200 ease-in-out lg:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {renderNavContent()}
            </aside>

            {/* Desktop Fixed Sidebar */}
            <aside className="hidden w-72 shrink-0 lg:block lg:min-h-screen">
                {renderNavContent()}
            </aside>
        </>
    );
};

export default Sidebar;