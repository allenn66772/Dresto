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
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export type SidebarTab =
    | "overview"
    | "branches"
    | "complaints"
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

export const Sidebar: React.FC<SidebarProps> = ({
    activeTab,
    onSelectTab,
    restaurantName = "Grand Horizon",
    complaintsCount = 0,
    onLogout,
}) => {
    const [mobileOpen, setMobileOpen] = useState(false);

    const navItems: NavItem[] = [
        {
            id: "overview",
            label: "Overview",
            icon: LayoutDashboard,
            path:'/overview'

        },
        {
            id: "branches",
            label: "Branches",
            icon: GitBranch,
            path:"/list/branches",
        },
        {
            id: "complaints",
            label: "Customer Complaints",
            icon: MessageSquareWarning,
            badge: complaintsCount > 0 ? complaintsCount : undefined,
            path:"/complaints"
        },
        {
            id: "reviews",
            label: "Review",
            icon: Star,
            path: "/reviews",

        },
        {
            id: "menu",
            label: "Menu",
            icon: UtensilsCrossed,
            path:"/menu"
        },
    ];

    const navigate = useNavigate()

    const handleSelect = (item: NavItem) => {
        onSelectTab(item.id);
        if (item.path) navigate(item.path);
        setMobileOpen(false)
    }


    const renderNavContent = () => (
        <div className="flex h-full flex-col justify-between  ">
            <div>
                {/* Brand / Restaurant Header */}
                <div className="flex items-center justify-between border-b border-slate-800 px-5 py-5">
                    <div className="flex items-center gap-3 overflow-hidden">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
                            <Store className="h-5 w-5" />
                        </div>
                        <div className="truncate">
                            <p className="truncate text-sm font-semibold text-white">
                                {restaurantName}
                            </p>
                            <p className="text-xs text-slate-400">Owner Portal</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        onClick={() => setMobileOpen(false)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Navigation Links */}
                <nav className="mt-5 space-y-1.5 px-3" aria-label="Sidebar Navigation">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeTab === item.id;

                        return (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => handleSelect(item)}
                                className={`group flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${isActive
                                    ? "bg-emerald-600 text-white shadow-sm"
                                    : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
                                    }`}
                            >
                                <span className="flex items-center gap-3">
                                    <Icon
                                        className={`h-5 w-5 shrink-0 transition-colors ${isActive
                                            ? "text-white"
                                            : "text-slate-400 group-hover:text-white"
                                            }`}
                                    />
                                    <span>{item.label}</span>
                                </span>

                                {item.badge !== undefined && (
                                    <span
                                        className={`rounded-full px-2 py-0.5 text-xs font-semibold ${isActive
                                            ? "bg-white/20 text-white"
                                            : "bg-rose-500/20 text-rose-300"
                                            }`}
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
                <div className="border-t border-slate-800 p-3">
                    <button
                        type="button"
                        onClick={onLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-rose-500/10 hover:text-rose-400"
                    >
                        <LogOut className="h-5 w-5 shrink-0" />
                        <span>Logout</span>
                    </button>
                </div>
            )}
        </div>
    );

    return (
        <>
            {/* Mobile Top Bar */}
            <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 lg:hidden">
                <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                        <Store className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-semibold text-slate-900">
                        {restaurantName}
                    </span>
                </div>

                <button
                    type="button"
                    onClick={() => setMobileOpen(true)}
                    className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
                    aria-label="Open sidebar"
                >
                    <MenuIcon className="h-5 w-5" />
                </button>
            </div>

            {/* Mobile Drawer Backdrop */}
            {mobileOpen && (
                <div
                    className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs lg:hidden"
                    onClick={() => setMobileOpen(false)}
                />
            )}

            {/* Mobile Slide-Over Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 z-50 w-64 transform transition-transform duration-200 ease-in-out lg:hidden ${mobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                {renderNavContent()}
            </aside>

            {/* Desktop Fixed Sidebar */}
            <aside className="hidden w-64 shrink-0 lg:block lg:min-h-screen">
                {renderNavContent()}
            </aside>
        </>
    );
};

export default Sidebar;