import { useEffect, useState } from "react";
import { Check, LoaderCircle } from "lucide-react";
import { usePlanStore } from "../store/planStore";
import { useSubscriptionStore } from "../store/subscriptionStore";
import type { RazorpayResponse } from "../types/razorpay.types";

const focusRing =
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black";
const loadRazorpayScript = (): Promise<boolean> => {
    return new Promise((resolve) => {
        if (window.Razorpay) {
            resolve(true);
            return;
        }

        const existingScript = document.querySelector(
            'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
        );

        if (existingScript) {
            existingScript.addEventListener("load", () => resolve(true), {
                once: true,
            });

            existingScript.addEventListener("error", () => resolve(false), {
                once: true,
            });

            return;
        }

        const script = document.createElement("script");

        script.src = "https://checkout.razorpay.com/v1/checkout.js";
        script.async = true;

        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);

        document.body.appendChild(script);
    });
};
function Selectplan() {
    const {
        plans,
        loading: plansLoading,
        error: plansError,
        fetchPlans,
    } = usePlanStore();

    const {
        subscribe,
        loading: subscriptionLoading,
        error: subscriptionError,
    } = useSubscriptionStore();

    // Remember which card was tapped so only that button shows "Processing..."
    const [selectedPlanId, setSelectedPlanId] = useState<string | null>(null);

   
const handleSelectPlan = async (planId: string) => {
    setSelectedPlanId(planId);

    try {
        // Load Razorpay Checkout SDK
        const sdkLoaded = await loadRazorpayScript();

        if (!sdkLoaded || !window.Razorpay) {
            throw new Error("Unable to load Razorpay Checkout SDK");
        }

        const key = import.meta.env.VITE_RAZORPAY_KEY_ID;

        if (!key) {
            throw new Error("Razorpay Key ID is missing");
        }

        // Create subscription in backend
        const response = await subscribe(planId);

        const razorpaySubscriptionId =
            response.subscription?.razorpay_subscription_id;

        if (!response.success || !razorpaySubscriptionId) {
            throw new Error("Razorpay Subscription ID missing");
        }

        // Initialize Razorpay Checkout
      const options = {
    key: import.meta.env.VITE_RAZORPAY_KEY_ID,
    subscription_id: response.subscription.razorpay_subscription_id,

    name: "Dresto",
    description: "Subscription authentication",

    handler: (paymentResponse: RazorpayResponse) => {
        console.log("Authentication successful:", paymentResponse);
    },

    modal: {
        ondismiss: () => {
            console.log("Checkout dismissed");
        }
    }
};

const razorpay = new window.Razorpay(options);

razorpay.on("payment.failed", (response: any) => {
    console.error("Razorpay payment failure:", response.error);
});

razorpay.open();

        

    } catch (error: any) {
        console.error(
            "Subscription failed:",
            error.response?.data || error.message || error
        );
    } finally {
        setSelectedPlanId(null);
    }
};


    useEffect(() => {
        fetchPlans();
    }, [fetchPlans]);

   if (plansLoading) {
        return (
            <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-4 text-white">
                <span className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />

                <div className="relative flex flex-col items-center">
                    <div className="relative mb-7 flex h-20 w-20 items-center justify-center">
                        <div className="absolute inset-0 animate-ping rounded-full border border-white/10" />
                        <div className="absolute inset-1 rounded-full border-2 border-white/10" />
                        <LoaderCircle className="h-10 w-10 animate-spin text-white" strokeWidth={1.5} />
                    </div>

                    <h2 className="text-lg font-semibold tracking-tight">
                        Loading subscription plans
                    </h2>

                    <p className="mt-2 text-sm text-neutral-500">
                        Preparing the best options for your restaurant...
                    </p>

                    {/* <div className="mt-6 h-1 w-40 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-1/2 animate-[loading_1.5s_ease-in-out_infinite] rounded-full bg-white" />
                    </div>

                    <style>{`
                        @keyframes loading {
                            0% { transform: translateX(-100%); }
                            100% { transform: translateX(200%); }
                        }
                    `}</style> */}
                </div>
            </div>
        );
    }

    if (plansError) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-black px-4">
                <p
                    role="alert"
                    className="rounded-xl bg-white px-4 py-3 text-sm font-medium text-black"
                >
                    {plansError}
                </p>
            </div>
        );
    }

    if (plans.length === 0) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-black px-4 text-white">
                <p className="text-sm text-neutral-400">No subscription plans available.</p>
            </div>
        );
    }

    return (
        <div className="relative min-h-screen overflow-hidden bg-black px-4 py-12 text-white sm:px-6 sm:py-16 lg:px-8">
            {/* Light orb */}
            <span
                aria-hidden
                className="pointer-events-none absolute -top-32 left-1/2 h-80 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-white/10 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl">
                {/* Header */}
                <div className="mb-12 text-center sm:mb-14">
                    <span className="mb-4 inline-block rounded-full border border-white/25 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-300">
                        Simple &amp; flexible pricing
                    </span>

                    <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                        Choose the right plan
                        <span className="block text-neutral-500">for your restaurant</span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-neutral-400 sm:text-base">
                        Everything you need to manage your restaurant, streamline operations
                        and deliver a better customer experience.
                    </p>
                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-7 md:grid-cols-3">
                    {plans.map((plan) => {
                        const isProcessing =
                            subscriptionLoading && selectedPlanId === plan.id;

                        return (
                            <div
                                key={plan.id}
                                className="relative flex flex-col rounded-2xl border border-white/15 bg-black p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white/5 sm:p-7"
                            >
                                {/* Plan Info */}
                                <div className="mb-6">
                                    <h2 className="text-xl font-bold">{plan.name}</h2>
                                    <p className="mt-2 min-h-10 text-sm leading-6 text-neutral-400">
                                        {plan.description}
                                    </p>
                                </div>

                                {/* Price */}
                                <div className="mb-6 border-y border-white/15 py-5">
                                    <div className="flex flex-wrap items-baseline gap-1">
                                        <span className="text-4xl font-bold tracking-tight">
                                            {plan.currency} {(plan.amount/100).toFixed(2)}
                                        </span>
                                        <span className="text-sm text-neutral-400">
                                            / {plan.billing_cycle}
                                        </span>
                                    </div>
                                    <p className="mt-2 text-xs text-neutral-500">
                                        Billed per subscription cycle
                                    </p>
                                </div>

                                {/* Button */}
                                <button
                                    type="button"
                                    onClick={() => handleSelectPlan(plan.id)}
                                    disabled={subscriptionLoading}
                                    className={`mb-7 w-full rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-black transition-colors hover:bg-neutral-200 disabled:cursor-not-allowed disabled:opacity-60 ${focusRing}`}
                                >
                                    {isProcessing ? "Processing..." : `Choose ${plan.name}`}
                                </button>

                                {/* Plan details */}
                                <div className="flex-1">
                                    <p className="mb-4 text-sm font-semibold">Plan details</p>

                                    <ul className="space-y-3.5">
                                        <li className="flex items-start gap-3 text-sm text-neutral-300">
                                            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white text-black">
                                                <Check className="h-3 w-3" strokeWidth={3} />
                                            </span>
                                            {plan.description}
                                        </li>

                                        <li className="flex items-start gap-3 text-sm text-neutral-300">
                                            <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-white text-black">
                                                <Check className="h-3 w-3" strokeWidth={3} />
                                            </span>
                                            {plan.billing_cycle} billing
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {subscriptionError && (
                    <p
                        role="alert"
                        className="mx-auto mt-6 max-w-md rounded-xl bg-white px-4 py-3 text-center text-sm font-medium text-black"
                    >
                        {subscriptionError}
                    </p>
                )}

                {/* Footer */}
                <div className="mt-12 text-center sm:mt-14">
                    <p className="text-sm text-neutral-400">
                        Need help choosing a plan?
                        <button
                            type="button"
                            className={`ml-1 rounded font-semibold text-white underline-offset-4 hover:underline ${focusRing}`}
                        >
                            Contact our support team
                        </button>
                    </p>

                    <p className="mt-3 text-xs text-neutral-500">
                        Prices exclude applicable taxes.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Selectplan;