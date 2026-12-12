import {
    CreditCard,
    Package,
    Users,
    Heart,
    TrendingUp,
    CheckCircle2,
    Clock,
    Utensils,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '../hotelcomponents/Header';

/* ------------------------------------------------------------------ */
/*  Monochrome design: white on black                                  */
/*  Black page · hairline white borders · frosted glass for mockups    */
/* ------------------------------------------------------------------ */

const focusRing =
    'focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black';

// Frosted glass used by the floating mockup cards
const glass: React.CSSProperties = {
    background:
        'linear-gradient(145deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.04) 100%)',
    backdropFilter: 'blur(20px) saturate(140%)',
    WebkitBackdropFilter: 'blur(20px) saturate(140%)',
    border: '1px solid rgba(255,255,255,0.18)',
    boxShadow:
        '0 16px 40px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.28)',
};

const features = [
    {
        Icon: CreditCard,
        title: 'Smart POS & Ordering',
        text: 'Contactless tableside ordering, split billing, and instant kitchen ticket routing.',
    },
    {
        Icon: Package,
        title: 'Inventory & Cost Control',
        text: 'Real-time stock tracking, automated vendor alerts, and ingredient-level recipe costing.',
    },
    {
        Icon: Users,
        title: 'Staff & Shift Management',
        text: 'Drag-and-drop shift scheduling, PIN clock-ins, tip pooling, and automated payroll sync.',
    },
    {
        Icon: Heart,
        title: 'Customer Insights & Loyalty',
        text: 'Built-in guest CRM, custom digital rewards, automated feedback loops, and repeat-visit campaigns.',
    },
];

const kitchenQueue = [
    { label: 'Dine-in orders', value: 70, bar: 'bg-white' },
    { label: 'Online delivery', value: 20, bar: 'bg-neutral-400' },
    { label: 'Takeaway', value: 10, bar: 'bg-neutral-600' },
];

export default function Landingpage() {
    return (

       <>
       <Header/>
            <div className="min-h-screen bg-black font-sans text-white antialiased selection:bg-white selection:text-black">
                {/* Navigation Bar */}
    
                {/* Hero Section */}
                <section className="relative overflow-hidden pb-20 pt-12 sm:pt-16 lg:pb-32 lg:pt-24">
                    {/* Light orbs */}
                    <span
                        aria-hidden
                        className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
                    />
                    <span
                        aria-hidden
                        className="pointer-events-none absolute -right-24 top-1/3 h-96 w-96 rounded-full bg-neutral-300/10 blur-3xl"
                    />
    
                    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
                            {/* Left Copy Column */}
                            <div className="space-y-7 lg:col-span-5">
                                <h1 className="text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-[52px]">
                                    The all-in-one operating system for modern restaurants.
                                </h1>
    
                                <p className="text-base leading-relaxed text-neutral-400 sm:text-lg">
                                    Streamline reservations, POS, staff scheduling, inventory, and
                                    online ordering, all in one powerful platform built for
                                    restaurants, cafes, and multi-location dining.
                                </p>
    
                                {/* CTA Buttons */}
                                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                                    <Link
                                        to="/owner/login"
                                        className={`rounded-full bg-white px-7 py-3.5 text-center text-sm font-semibold text-black transition-colors hover:bg-neutral-200 ${focusRing}`}
                                    >
                                        Get started free
                                    </Link>
                                    <button
                                        type="button"
                                        className={`rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10 ${focusRing}`}
                                    >
                                        Watch 2-min demo
                                    </button>
                                </div>
    
                                {/* Social Proof */}
                                <div className="space-y-4 border-t border-white/15 pt-6">
                                    <p className="text-xs font-medium text-neutral-500">
                                        Trusted by 4,500+ restaurants worldwide
                                    </p>
                                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-neutral-500">
                                        <span className="font-serif text-sm font-bold italic">Bistro & Co</span>
                                        <span className="font-mono text-sm font-bold tracking-wider">THE OAK</span>
                                        <span className="font-sans text-sm font-extrabold">Delica</span>
                                        <span className="font-serif text-sm font-semibold">Saffron</span>
                                        <span className="font-sans text-xs font-bold uppercase tracking-widest">
                                            Urban Grill
                                        </span>
                                    </div>
                                </div>
                            </div>
    
                            {/* Right Device Mockups Column */}
                            <div className="relative lg:col-span-7">
                                {/* Decorative shapes */}
                                <div className="absolute -right-4 -top-6 -z-0 hidden h-40 w-40 rounded-3xl border border-white/15 bg-white/5 sm:block" />
                                <div className="absolute -bottom-6 left-10 -z-0 hidden h-24 w-32 rounded-2xl border border-white/15 bg-white/10 sm:block" />
    
                                {/* Laptop Frame */}
                                <div className="relative z-10 rounded-2xl border border-white/20 bg-neutral-900 p-2.5 shadow-2xl shadow-white/5">
                                    <div className="overflow-hidden rounded-xl border border-white/15 bg-black">
                                        {/* Mock App Header */}
                                        <div className="flex items-center justify-between border-b border-white/15 px-4 py-2.5">
                                            <div className="flex items-center gap-2">
                                                <div className="flex h-5 w-5 items-center justify-center rounded bg-white text-xs font-bold text-black">
                                                    D
                                                </div>
                                                <span className="text-xs font-bold">Dresto</span>
                                            </div>
                                            <span className="rounded-md bg-white px-2.5 py-1 text-[10px] font-semibold text-black">
                                                + New order
                                            </span>
                                        </div>
    
                                        {/* Mock Dashboard Body */}
                                        <div className="grid min-h-[310px] grid-cols-12">
                                            {/* Sidebar */}
                                            <div className="col-span-3 hidden space-y-1.5 border-r border-white/15 p-3 sm:block">
                                                <div className="rounded-md bg-white px-2.5 py-1.5 text-xs font-semibold text-black">
                                                    Dashboard
                                                </div>
                                                {['Orders', 'Tables', 'Reservations', 'Inventory', 'Staff', 'Reports'].map(
                                                    (item) => (
                                                        <div key={item} className="px-2.5 py-1.5 text-xs text-neutral-500">
                                                            {item}
                                                        </div>
                                                    )
                                                )}
                                            </div>
    
                                            {/* Main Metrics Area */}
                                            <div className="col-span-12 space-y-4 p-4 sm:col-span-9">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="text-sm font-bold">Dashboard</h3>
                                                    <span className="text-[11px] text-neutral-500">Today, live view</span>
                                                </div>
    
                                                {/* KPI Cards */}
                                                <div className="grid grid-cols-3 gap-2.5">
                                                    <div className="rounded-lg border border-white/15 bg-white/5 p-3">
                                                        <p className="text-[10px] font-medium text-neutral-400">Live revenue</p>
                                                        <p className="mt-0.5 text-base font-bold">$3,500</p>
                                                        <span className="mt-1 inline-flex items-center gap-0.5 text-[10px] font-medium text-neutral-300">
                                                            <TrendingUp className="h-3 w-3" /> +14.2%
                                                        </span>
                                                    </div>
    
                                                    <div className="rounded-lg border border-white/15 bg-white/5 p-3">
                                                        <p className="text-[10px] font-medium text-neutral-400">Tables occupied</p>
                                                        <p className="mt-0.5 text-base font-bold">84%</p>
                                                        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                                                            <div className="h-full w-[84%] rounded-full bg-white" />
                                                        </div>
                                                    </div>
    
                                                    <div className="rounded-lg border border-white/15 bg-white/5 p-3">
                                                        <p className="text-[10px] font-medium text-neutral-400">Active orders</p>
                                                        <p className="mt-0.5 text-base font-bold">28</p>
                                                        <span className="mt-1 block text-[10px] font-medium text-neutral-300">
                                                            6 in prep
                                                        </span>
                                                    </div>
                                                </div>
    
                                                {/* Reservations Preview */}
                                                <div className="space-y-2.5 rounded-lg border border-white/15 bg-white/5 p-3.5">
                                                    <div className="flex items-center justify-between">
                                                        <span className="text-xs font-semibold">Upcoming reservations</span>
                                                        <span className="rounded border border-white/25 px-2 py-0.5 text-[10px] font-medium text-neutral-300">
                                                            Evening shift
                                                        </span>
                                                    </div>
                                                    <div className="grid grid-cols-1 gap-2 text-[11px] sm:grid-cols-3">
                                                        <div className="rounded border border-white bg-white p-2 text-black">
                                                            <p className="font-semibold">Table 04 • 4 guests</p>
                                                            <p className="text-[10px] text-neutral-600">7:30 PM • Confirmed</p>
                                                        </div>
                                                        <div className="rounded border border-white/30 p-2">
                                                            <p className="font-semibold">Table 11 • 2 guests</p>
                                                            <p className="text-[10px] text-neutral-400">7:45 PM • VIP</p>
                                                        </div>
                                                        <div className="rounded border border-white/15 p-2">
                                                            <p className="font-semibold">Table 08 • 6 guests</p>
                                                            <p className="text-[10px] text-neutral-400">8:00 PM • Seated</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
    
                                {/* Floating Left Card: Kitchen Queue (glass) */}
                                <div
                                    className="absolute -left-8 bottom-8 z-20 hidden w-56 rounded-xl p-3.5 md:block"
                                    style={glass}
                                >
                                    <div className="mb-2.5 flex items-center justify-between">
                                        <span className="text-xs font-bold">Kitchen queue</span>
                                        <Utensils className="h-3.5 w-3.5" />
                                    </div>
                                    <div className="space-y-2.5 text-[11px]">
                                        {kitchenQueue.map(({ label, value, bar }) => (
                                            <div key={label}>
                                                <div className="mb-1 flex justify-between text-neutral-300">
                                                    <span>{label}</span>
                                                    <span className="font-semibold text-white">{value}%</span>
                                                </div>
                                                <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                                                    <div
                                                        className={`h-full rounded-full ${bar}`}
                                                        style={{ width: `${value}%` }}
                                                    />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
    
                                {/* Floating Right Mobile Mockup */}
                                <div className="absolute -bottom-8 -right-4 z-20 hidden w-44 rounded-[26px] border border-white/25 bg-neutral-900 p-2 shadow-2xl shadow-white/5 sm:block">
                                    <div className="space-y-2.5 overflow-hidden rounded-[20px] bg-black p-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[11px] font-bold">Dresto mobile</span>
                                            <span className="h-2 w-2 rounded-full bg-white" />
                                        </div>
                                        <div className="flex h-16 flex-col justify-end rounded-lg border border-white/20 bg-white/10 p-2">
                                            <span className="text-[9px] uppercase tracking-wider text-neutral-400">
                                                Main dining
                                            </span>
                                            <span className="text-xs font-bold">14 active tables</span>
                                        </div>
                                        <div className="space-y-1.5">
                                            <div className="flex items-center justify-between rounded bg-white/10 p-1.5 text-[10px]">
                                                <span className="flex items-center gap-1 font-medium text-neutral-300">
                                                    <CheckCircle2 className="h-3 w-3 text-white" /> Order #204
                                                </span>
                                                <span className="font-bold">$64.00</span>
                                            </div>
                                            <div className="flex items-center justify-between rounded bg-white/10 p-1.5 text-[10px]">
                                                <span className="flex items-center gap-1 font-medium text-neutral-300">
                                                    <Clock className="h-3 w-3 text-neutral-400" /> Order #205
                                                </span>
                                                <span className="font-bold">$42.50</span>
                                            </div>
                                        </div>
                                        <button
                                            type="button"
                                            className="w-full rounded-lg bg-white py-1.5 text-[10px] font-semibold text-black"
                                        >
                                            Open POS
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
    
                {/* Key Features Section */}
                <section id="features" className="border-t border-white/15 py-16 sm:py-20">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="mx-auto mb-12 max-w-2xl text-center">
                            <p className="text-sm font-semibold tracking-wide text-neutral-400">
                                Key features
                            </p>
                            <h2 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
                                Everything you need to run a thriving restaurant
                            </h2>
                        </div>
    
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
                            {features.map(({ Icon, title, text }) => (
                                <div
                                    key={title}
                                    className="group rounded-2xl border border-white/15 bg-black p-6 transition-colors hover:border-white/50 hover:bg-white/5"
                                >
                                    <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white text-black">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                    <h3 className="mb-2 text-base font-bold">{title}</h3>
                                    <p className="text-sm leading-relaxed text-neutral-400">{text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </div>
       </>
    );
}