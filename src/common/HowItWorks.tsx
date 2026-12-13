
import {
    Store,
    Utensils,
    Users,
    QrCode,
    Smartphone,
    Bell,
    CheckCircle2,
    ArrowRight,
    LayoutDashboard,
    GitBranch,
} from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
    {
        number: "01",
        title: "Create your restaurant",
        description:
            "Create your Dresto account and set up your restaurant profile. Add your restaurant details and create branches from one owner account.",
        icon: Store,
        points: ["Create your owner account", "Add restaurant details", "Manage multiple branches"],
    },
    {
        number: "02",
        title: "Set up your operations",
        description:
            "Prepare your restaurant digitally. Add menu items, organize tables, and create staff access for each branch.",
        icon: LayoutDashboard,
        points: ["Build your digital menu", "Add and manage tables", "Create branch staff accounts"],
    },
    {
        number: "03",
        title: "Generate table QR codes",
        description:
            "Generate a unique QR code for each table. Download and print the QR codes so customers can access your restaurant experience.",
        icon: QrCode,
        points: ["Generate table-specific QR codes", "Download QR codes", "Place them on your tables"],
    },
    {
        number: "04",
        title: "Customers scan and explore",
        description:
            "Customers scan the QR code at their table to access the digital menu and view available items directly on their phones.",
        icon: Smartphone,
        points: ["No app installation required", "Browse the digital menu", "See item availability"],
    },
    {
        number: "05",
        title: "Handle customer assistance",
        description:
            "Customers can request assistance from their table, such as asking for water, the bill, or other help. Staff can view and respond to these requests.",
        icon: Bell,
        points: ["Receive table assistance requests", "Identify the requesting table", "Keep staff informed"],
    },
];

const HowItWorks = () => {
    return (
        <main className="min-h-screen bg-black text-white">
            {/* Hero */}
            <section className="relative overflow-hidden border-b border-white/10 px-6 py-28 md:py-36">
                <div className="pointer-events-none absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-white/[0.06] blur-[120px]" />

                <div className="relative mx-auto max-w-5xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium uppercase tracking-[0.25em] text-white/60">
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                        How Dresto works
                    </span>

                    <h1 className="mt-8 text-5xl font-semibold leading-tight tracking-tight sm:text-6xl md:text-7xl">
                        From restaurant setup
                        <br />
                        to <span className="text-white/40">better operations.</span>
                    </h1>

                    <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/50 md:text-lg">
                        Dresto brings your restaurant's digital menu, tables, staff, and
                        customer assistance into one connected platform.
                    </p>

                    <a
                        href="#steps"
                        className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-semibold text-black transition hover:bg-white/85"
                    >
                        Explore how it works
                        <ArrowRight size={17} />
                    </a>
                </div>
            </section>

            {/* Steps */}
            <section id="steps" className="px-6 py-24 md:py-32">
                <div className="mx-auto max-w-6xl">
                    <div className="mb-16 max-w-2xl">
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
                            The process
                        </p>
                        <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
                            Five steps.
                            <br />
                            <span className="text-white/40">One connected experience.</span>
                        </h2>
                    </div>

                    <div className="space-y-5">
                        {steps.map((step) => {
                            const Icon = step.icon;

                            return (
                                <article
                                    key={step.number}
                                    className="group grid gap-8 rounded-2xl border border-white/10 bg-white/[0.025] p-7 transition duration-300 hover:border-white/25 hover:bg-white/[0.045] md:grid-cols-[100px_1fr_220px] md:items-center md:p-10"
                                >
                                    <div>
                                        <span className="text-4xl font-light tracking-tight text-white/25">
                                            {step.number}
                                        </span>
                                    </div>

                                    <div>
                                        <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/[0.04]">
                                            <Icon size={22} strokeWidth={1.6} />
                                        </div>

                                        <h3 className="text-2xl font-semibold tracking-tight">
                                            {step.title}
                                        </h3>

                                        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/50 md:text-base">
                                            {step.description}
                                        </p>

                                        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                                            {step.points.map((point) => (
                                                <li
                                                    key={point}
                                                    className="flex items-center gap-2 text-sm text-white/65"
                                                >
                                                    <CheckCircle2
                                                        size={15}
                                                        className="shrink-0 text-white/50"
                                                    />
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="hidden justify-end md:flex">
                                        <div className="flex h-32 w-32 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.025] transition group-hover:border-white/20">
                                            <Icon
                                                size={54}
                                                strokeWidth={1}
                                                className="text-white/50 transition group-hover:text-white"
                                            />
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* Platform overview */}
            <section className="border-y border-white/10 bg-white/[0.025] px-6 py-24">
                <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:items-center">
                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
                            One platform
                        </p>
                        <h2 className="mt-5 text-4xl font-semibold tracking-tight md:text-5xl">
                            Everything connected.
                            <span className="text-white/40"> One place to manage.</span>
                        </h2>
                        <p className="mt-6 text-base leading-8 text-white/50">
                            Owners manage their restaurant branches, menus, tables, and staff.
                            Staff manage day-to-day table activity, while customers access
                            the menu and request assistance using their phones.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        {[
                            { icon: GitBranch, title: "Branches", text: "Manage locations" },
                            { icon: Utensils, title: "Menu", text: "Digital menu control" },
                            { icon: Users, title: "Staff", text: "Branch staff access" },
                            { icon: Bell, title: "Assistance", text: "Table requests" },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-white/10 bg-black p-6"
                                >
                                    <Icon size={23} className="text-white/70" />
                                    <h3 className="mt-7 text-lg font-medium">{item.title}</h3>
                                    <p className="mt-2 text-xs text-white/40">{item.text}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 py-28 text-center">
                <div className="mx-auto max-w-3xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40">
                        Get started
                    </p>

                    <h2 className="mt-6 text-4xl font-semibold tracking-tight md:text-6xl">
                        Ready to bring your restaurant together?
                    </h2>

                    <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-white/50">
                        Start managing your restaurant's digital experience with Dresto.
                    </p>

                    <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                        <Link
                            to="/owner/register"
                            className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-semibold text-black transition hover:bg-white/85"
                        >
                            Get started
                            <ArrowRight size={17} />
                        </Link>

                        <Link
                            to="/"
                            className="inline-flex items-center justify-center rounded-full border border-white/20 px-8 py-4 text-sm font-medium text-white transition hover:bg-white/10"
                        >
                            Back to home
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default HowItWorks;
