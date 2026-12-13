
import {
    ArrowRight,
    QrCode,
    Utensils,
    Users,
    GitBranch,
    Bell,
    LayoutDashboard,
    Target,
    Lightbulb,
    ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

const features = [
    {
        Icon: QrCode,
        title: "QR Table Experience",
        description:
            "Connect restaurant tables with digital experiences through QR codes, making it easier for customers to access their table services.",
    },
    {
        Icon: Utensils,
        title: "Digital Menu Management",
        description:
            "Create and manage restaurant menus, update item details, and control availability whenever needed.",
    },
    {
        Icon: Users,
        title: "Staff Management",
        description:
            "Manage branch-specific staff accounts and give your team the tools they need to handle daily operations.",
    },
    {
        Icon: Bell,
        title: "Customer Assistance",
        description:
            "Let customers request assistance directly from their tables and help staff respond to their needs.",
    },
    {
        Icon: GitBranch,
        title: "Multi-Branch Management",
        description:
            "Manage multiple restaurant branches through a centralized owner experience.",
    },
    {
        Icon: LayoutDashboard,
        title: "Centralized Dashboard",
        description:
            "Bring important restaurant management activities together in one organized workspace.",
    },
];

const values = [
    {
        Icon: Target,
        title: "Simplicity",
        description:
            "Technology should make restaurant operations easier, not more complicated.",
    },
    {
        Icon: Lightbulb,
        title: "Practical Innovation",
        description:
            "We focus on useful digital tools that solve real operational challenges.",
    },
    {
        Icon: ShieldCheck,
        title: "Reliability",
        description:
            "Restaurant teams need dependable tools they can use throughout their working day.",
    },
];

const Aboutus = () => {
    return (
        <main className="min-h-screen bg-black font-sans text-white antialiased selection:bg-white selection:text-black">

            {/* Hero */}
            <section className="relative overflow-hidden border-b border-white/10">
                <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-white/10 blur-[120px]" />
                <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-neutral-500/10 blur-[120px]" />

                <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32 lg:py-40">
                    <div className="max-w-4xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-300">
                            <span className="h-1.5 w-1.5 rounded-full bg-white" />
                            About Dresto
                        </span>

                        <h1 className="mt-8 text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-8xl">
                            Better restaurant
                            <span className="block text-neutral-500">
                                management starts here.
                            </span>
                        </h1>

                        <p className="mt-8 max-w-2xl text-base leading-8 text-neutral-400 sm:text-lg">
                            Dresto is a restaurant management platform designed
                            to bring everyday restaurant operations into one
                            connected digital experience.
                            From digital menus to table assistance and staff
                            management, we aim to make restaurant operations
                            simpler and more organized.
                        </p>

                        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                            <Link
                                to="/owner/register"
                                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-black transition hover:bg-neutral-200"
                            >
                                Get started
                                <ArrowRight className="h-4 w-4" />
                            </Link>

                            <Link
                                to="/"
                                className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                            >
                                Explore Dresto
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission */}
            <section className="border-b border-white/10 py-24 sm:py-32">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-24">

                    <div>
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
                            Our Mission
                        </p>

                        <h2 className="mt-5 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
                            Making restaurant technology work for people.
                        </h2>

                        <p className="mt-7 leading-8 text-neutral-400">
                            Running a restaurant involves coordinating people,
                            tables, menus, and customer experiences every day.
                            Managing these activities across disconnected tools
                            can make things unnecessarily difficult.
                        </p>

                        <p className="mt-5 leading-8 text-neutral-400">
                            Dresto aims to bring these essential activities
                            together through a centralized platform, helping
                            restaurant owners and staff manage their operations
                            with greater clarity and control.
                        </p>
                    </div>

                    <div className="relative">
                        <div className="rounded-3xl border border-white/15 bg-neutral-950 p-7 sm:p-10">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-black">
                                <Utensils className="h-7 w-7" />
                            </div>

                            <h3 className="mt-8 text-3xl font-bold">
                                One platform.
                                <span className="block text-neutral-500">
                                    Connected operations.
                                </span>
                            </h3>

                            <p className="mt-5 text-sm leading-7 text-neutral-400">
                                From the restaurant owner managing branches
                                to the staff member responding to a table
                                request, Dresto is designed to connect
                                everyday restaurant workflows.
                            </p>

                            <div className="mt-10 h-px bg-white/15" />

                            <div className="mt-6 flex items-center justify-between">
                                <span className="text-xs uppercase tracking-widest text-neutral-500">
                                    Built for restaurants
                                </span>
                                <span className="text-sm font-bold tracking-widest">
                                    DRESTO
                                </span>
                            </div>
                        </div>
                    </div>

                </div>
            </section>

            {/* What We Do */}
            <section className="border-b border-white/10 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">

                    <div className="mx-auto mb-16 max-w-2xl text-center">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
                            What We Do
                        </p>

                        <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
                            Tools for modern restaurant operations.
                        </h2>

                        <p className="mt-5 leading-7 text-neutral-400">
                            Essential restaurant workflows, brought together
                            in one digital platform.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {features.map(({ Icon, title, description }) => (
                            <div
                                key={title}
                                className="group rounded-2xl border border-white/10 bg-neutral-950 p-7 transition duration-300 hover:border-white/40 hover:bg-neutral-900"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-black transition-transform duration-300 group-hover:scale-105">
                                    <Icon className="h-5 w-5" />
                                </div>

                                <h3 className="mt-7 text-lg font-bold">
                                    {title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-neutral-400">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="border-b border-white/10 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-5 sm:px-8">

                    <div className="max-w-2xl">
                        <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
                            What Guides Us
                        </p>

                        <h2 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
                            Built around what matters.
                        </h2>

                        <p className="mt-5 leading-7 text-neutral-400">
                            Our approach to building Dresto is guided by
                            three simple principles.
                        </p>
                    </div>

                    <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
                        {values.map(({ Icon, title, description }, index) => (
                            <div key={title} className="border-t border-white/20 pt-7">
                                <div className="flex items-center justify-between">
                                    <Icon className="h-6 w-6 text-neutral-300" />
                                    <span className="text-xs text-neutral-600">
                                        0{index + 1}
                                    </span>
                                </div>

                                <h3 className="mt-7 text-xl font-bold">
                                    {title}
                                </h3>

                                <p className="mt-4 text-sm leading-7 text-neutral-400">
                                    {description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="relative overflow-hidden py-24 sm:py-32">
                <div className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-[120px]" />

                <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
                    <p className="text-xs font-bold uppercase tracking-[0.25em] text-neutral-500">
                        Start with Dresto
                    </p>

                    <h2 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
                        Ready to simplify your restaurant operations?
                    </h2>

                    <p className="mx-auto mt-6 max-w-2xl leading-7 text-neutral-400">
                        Bring your restaurant workflows together and
                        explore a more connected way to manage your business.
                    </p>

                    <Link
                        to="/owner/register"
                        className="mt-10 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition hover:bg-neutral-200"
                    >
                        Get started with Dresto
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>

        </main>
    );
};

export default Aboutus;
