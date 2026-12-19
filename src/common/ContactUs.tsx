import { useState, type FormEvent } from "react";
import {
    Mail,
    Phone,
    // MapPin,
    // Clock,
    Send,
    CheckCircle2,
    Building2,
    Headphones,
} from "lucide-react";

export default function ContactUs() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [topic, setTopic] = useState("General Inquiry");
    const [message, setMessage] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !email.trim() || !message.trim()) return;
        setSubmitted(true);
    };

    const handleReset = () => {
        setName("");
        setEmail("");
        setPhone("");
        setTopic("General Inquiry");
        setMessage("");
        setSubmitted(false);
    };

    return (
        <div className="min-h-screen bg-black px-4 py-12 text-white sm:px-6 lg:px-8">
            <div className="mx-auto max-w-6xl">
                {/* Header */}
                <div className="mx-auto max-w-2xl text-center">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black px-3.5 py-1 text-xs font-semibold text-white">
                        <Headphones className="h-3.5 w-3.5" />
                        We’re here to help
                    </span>
                    <h1 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Contact Us
                    </h1>
                    <p className="mt-3 text-base text-white/70">
                        Have questions about setting up your restaurant, managing branches, or choosing a plan? Reach out to our team.
                    </p>
                </div>

                {/* Main Content Grid */}
                <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
                    {/* Left Column: Contact Info Cards */}
                    <div className="space-y-4">
                        <div className="rounded-2xl border border-white/15 bg-neutral-950 p-6">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                                    <Mail className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-white">
                                        Email Support
                                    </h2>
                                    <p className="mt-1 text-sm text-white/70">
                                        For onboarding, billing, and account assistance.
                                    </p>
                                    <a
                                        href="mailto:parallaxlabs.in@gmail.com"
                                        className="mt-2 inline-block text-sm font-semibold text-white underline underline-offset-4 hover:text-white/80"
                                    >
                                        parallaxlabs.in@gmail.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-2xl border border-white/15 bg-neutral-950 p-6">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                                    <Phone className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-white">
                                        Sales &amp; Partner Desk
                                    </h2>
                                    <p className="mt-1 text-sm text-white/70">
                                        Speak directly with our restaurant onboarding specialists.
                                    </p>
                                    <a
                                        href="tel:+91 90375 90357"
                                        className="mt-2 inline-block text-sm font-semibold text-white underline underline-offset-4 hover:text-white/80"
                                    >
                                        +91 90375 90357
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* <div className="rounded-2xl border border-white/15 bg-neutral-950 p-6">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-black">
                                    <MapPin className="h-5 w-5" />
                                </div>
                                <div>
                                    <h2 className="text-base font-bold text-white">
                                        Office Address
                                    </h2>
                                    <p className="mt-1 text-sm leading-relaxed text-white/70">
                                        Dresto Technologies, Infopark Phase II, Kakkanad, Kochi, Kerala 682030
                                    </p>
                                    <p className="mt-2 flex items-center gap-1.5 text-xs font-medium text-white/60">
                                        <Clock className="h-3.5 w-3.5 text-white" />
                                        Mon – Sat, 9:30 AM – 6:30 PM IST
                                    </p>
                                </div>
                            </div>
                        </div> */}
                    </div>

                    {/* Right Column: Contact Form */}
                    <div className="rounded-2xl border border-white/15 bg-neutral-950 p-6 sm:p-8">
                        {submitted ? (
                            <div className="flex h-full flex-col items-center justify-center py-10 text-center">
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-black">
                                    <CheckCircle2 className="h-8 w-8" />
                                </div>
                                <h2 className="mt-4 text-xl font-bold text-white">
                                    Message Received
                                </h2>
                                <p className="mt-2 max-w-sm text-sm text-white/70">
                                    Thanks for reaching out,{" "}
                                    <span className="font-semibold text-white">{name}</span>. Our
                                    team will get back to you at{" "}
                                    <span className="font-semibold text-white">{email}</span>{" "}
                                    within 24 hours.
                                </p>
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="mt-6 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
                                >
                                    Send Another Message
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <h2 className="text-lg font-bold text-white">
                                        Send us a message
                                    </h2>
                                    <p className="mt-1 text-xs text-white/60">
                                        Fill out the form below and we’ll connect you with the right team.
                                    </p>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="contact-name"
                                            className="mb-1.5 block text-xs font-semibold text-white/90"
                                        >
                                            Full Name *
                                        </label>
                                        <input
                                            id="contact-name"
                                            type="text"
                                            required
                                            value={name}
                                            onChange={(e) => setName(e.target.value)}
                                            placeholder="Enter Full Name"
                                            className="w-full rounded-xl border border-white/20 bg-black px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-hidden"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact-email"
                                            className="mb-1.5 block text-xs font-semibold text-white/90"
                                        >
                                            Email Address *
                                        </label>
                                        <input
                                            id="contact-email"
                                            type="email"
                                            required
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="Enter Your Email Address"
                                            className="w-full rounded-xl border border-white/20 bg-black px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-hidden"
                                        />
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label
                                            htmlFor="contact-phone"
                                            className="mb-1.5 block text-xs font-semibold text-white/90"
                                        >
                                            Phone Number
                                        </label>
                                        <input
                                            id="contact-phone"
                                            type="tel"
                                            value={phone}
                                            onChange={(e) => setPhone(e.target.value)}
                                            placeholder="Enter Vaild Phone Number"
                                            className="w-full rounded-xl border border-white/20 bg-black px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-hidden"
                                        />
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="contact-topic"
                                            className="mb-1.5 block text-xs font-semibold text-white/90"
                                        >
                                            Topic
                                        </label>
                                        <div className="relative">
                                            <select
                                                id="contact-topic"
                                                value={topic}
                                                onChange={(e) => setTopic(e.target.value)}
                                                className="w-full appearance-none rounded-xl border border-white/20 bg-black px-3.5 py-2.5 pr-9 text-sm text-white focus:border-white focus:outline-hidden"
                                            >
                                                <option value="General Inquiry">General Inquiry</option>
                                                <option value="Restaurant Onboarding">Restaurant Onboarding</option>
                                                <option value="Pricing & Plans">Pricing &amp; Plans</option>
                                                <option value="Technical Support">Technical Support</option>
                                            </select>
                                            <Building2 className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-white/50" />
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label
                                        htmlFor="contact-message"
                                        className="mb-1.5 block text-xs font-semibold text-white/90"
                                    >
                                        Message *
                                    </label>
                                    <textarea
                                        id="contact-message"
                                        rows={4}
                                        required
                                        value={message}
                                        onChange={(e) => setMessage(e.target.value)}
                                        placeholder="Tell us about your restaurant, number of branches, or how we can help..."
                                        className="w-full resize-none rounded-xl border border-white/20 bg-black px-3.5 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-white focus:outline-hidden"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-white/90"
                                >
                                    <Send className="h-4 w-4" />
                                    <span>Send Message</span>
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}