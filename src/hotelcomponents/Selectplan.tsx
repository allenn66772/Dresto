
import { useEffect } from "react";
import { usePlanStore } from "../store/planStore";
import { useSubscriptionStore } from "../store/subscriptionStore";

function Selectplan() {

    const {
        plans,
        loading: plansLoading,
        error: plansError,
        fetchPlans
    } = usePlanStore();

    const {
        subscribe,
        loading: subscriptionLoading,
        error: subscriptionError
    } = useSubscriptionStore();

    const handleSelectPlan = async (planId: string) => {
        try {
            const response = await subscribe(planId);

            if (response.success && response.checkout_url) {
                window.location.assign(response.checkout_url);
            }

        } catch (error) {
            console.error("Subscription failed:", error);
        }
    };

    useEffect(() => {
        fetchPlans();
    }, [fetchPlans]);

    if (plansLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p>Loading subscription plans...</p>
            </div>
        );
    }

    if (plansError) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-red-500">{plansError}</p>
            </div>
        );
    }

    if (plans.length === 0) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p>No subscription plans available.</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#f8faf6] px-4 py-12 text-[#263323] sm:px-6 lg:px-8">

            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-14 text-center">

                    <span className="mb-4 inline-block rounded-full bg-[#e9efdf] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#657b42]">
                        Simple & Flexible Pricing
                    </span>

                    <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
                        Choose the right plan
                        <span className="block text-[#718b49]">
                            for your restaurant
                        </span>
                    </h1>

                    <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#7b8574] sm:text-base">
                        Everything you need to manage your restaurant,
                        streamline operations and deliver a better
                        customer experience.
                    </p>

                </div>

                {/* Pricing Cards */}
                <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-3">

                    {plans.map((plan) => (

                        <div
                            key={plan.id}
                            className="relative flex flex-col rounded-2xl border border-[#e5e9df] bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-lg"
                        >

                            {/* Plan Info */}
                            <div className="mb-7">

                                <h2 className="text-xl font-bold text-[#34432e]">
                                    {plan.name}
                                </h2>

                                <p className="mt-2 min-h-10 text-sm leading-6 text-[#899184]">
                                    {plan.description}
                                </p>

                            </div>

                            {/* Price */}
                            <div className="mb-7">

                                <div className="flex items-baseline gap-1">

                                    <span className="text-4xl font-bold tracking-tight text-[#34432e]">
                                        {plan.currency} {plan.amount}
                                    </span>

                                    <span className="text-sm text-[#899184]">
                                        / {plan.billing_cycle}
                                    </span>

                                </div>

                                <p className="mt-2 text-xs text-[#9ba294]">
                                    Billed per subscription cycle
                                </p>

                            </div>

                            {/* Button */}
                            <button
                                onClick={() => handleSelectPlan(plan.id)}
                                disabled={subscriptionLoading}
                                className="mb-8 w-full rounded-xl bg-[#718b49] px-5 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#5e753a] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {subscriptionLoading
                                    ? "Processing..."
                                    : `Choose ${plan.name}`}
                            </button>

                            {/* Plan details */}
                            <div className="flex-1">

                                <p className="mb-5 text-sm font-semibold text-[#34432e]">
                                    Plan details
                                </p>

                                <ul className="space-y-4">

                                    <li className="flex items-start gap-3 text-sm text-[#65705e]">
                                        <span className="text-[#718b49]">✓</span>
                                        {plan.description}
                                    </li>

                                    <li className="flex items-start gap-3 text-sm text-[#65705e]">
                                        <span className="text-[#718b49]">✓</span>
                                        {plan.billing_cycle} billing
                                    </li>

                                </ul>

                            </div>

                        </div>

                    ))}

                </div>

                {subscriptionError && (
                    <p className="mt-6 text-center text-sm text-red-500">
                        {subscriptionError}
                    </p>
                )}

                {/* Footer */}
                <div className="mt-14 text-center">

                    <p className="text-sm text-[#899184]">
                        Need help choosing a plan?
                        <span className="ml-1 cursor-pointer font-semibold text-[#718b49]">
                            Contact our support team
                        </span>
                    </p>

                    <p className="mt-3 text-xs text-[#a0a899]">
                        Prices exclude applicable taxes.
                    </p>

                </div>

            </div>

        </div>
    );
}

export default Selectplan;
