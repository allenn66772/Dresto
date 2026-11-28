export default function Reviews() {
    return (
        <div className="grid gap-6 p-5 text-slate-900 sm:p-7 lg:grid-cols-[.82fr_1.18fr]">
            {/* LEFT COLUMN */}
            <div className="grid content-start gap-6 lg:sticky lg:top-6">
                {/* Rating summary */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                    <div className="flex items-end gap-4">
                        <span className="font-[family-name:Fraunces,Georgia,serif] text-5xl font-bold leading-none text-slate-900">
                            4.6
                        </span>
                        <div>
                            <span
                                className="text-lg tracking-tight text-amber-500"
                                role="img"
                                aria-label="4.6 out of 5 stars"
                            >
                                ★★★★★
                            </span>
                            <p className="mt-0.5 text-sm text-slate-500">128 reviews</p>
                        </div>
                    </div>

                    <ul className="mt-5 grid gap-2.5">
                        <li className="flex items-center gap-3 text-sm">
                            <span className="w-3 font-medium text-slate-700">5</span>
                            <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                                <span className="block h-full w-[72%] rounded-full bg-amber-500" />
                            </span>
                            <span className="w-6 text-right text-slate-500">92</span>
                        </li>
                        <li className="flex items-center gap-3 text-sm">
                            <span className="w-3 font-medium text-slate-700">4</span>
                            <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                                <span className="block h-full w-[18%] rounded-full bg-amber-500" />
                            </span>
                            <span className="w-6 text-right text-slate-500">23</span>
                        </li>
                        <li className="flex items-center gap-3 text-sm">
                            <span className="w-3 font-medium text-slate-700">3</span>
                            <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                                <span className="block h-full w-[6%] rounded-full bg-amber-500" />
                            </span>
                            <span className="w-6 text-right text-slate-500">8</span>
                        </li>
                        <li className="flex items-center gap-3 text-sm">
                            <span className="w-3 font-medium text-slate-700">2</span>
                            <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                                <span className="block h-full w-[3%] rounded-full bg-amber-500" />
                            </span>
                            <span className="w-6 text-right text-slate-500">4</span>
                        </li>
                        <li className="flex items-center gap-3 text-sm">
                            <span className="w-3 font-medium text-slate-700">1</span>
                            <span className="h-2 flex-1 overflow-hidden rounded-full bg-slate-100">
                                <span className="block h-full w-[1%] rounded-full bg-amber-500" />
                            </span>
                            <span className="w-6 text-right text-slate-500">1</span>
                        </li>
                    </ul>
                </div>
            </div>

            {/* RIGHT COLUMN: review list */}
            <ul className="grid content-start gap-4">
                <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300">
                    <div className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-full bg-emerald-50 font-semibold text-emerald-700">
                            A
                        </span>
                        <div className="flex-1">
                            <p className="font-semibold leading-tight text-slate-900">Aisha Rahman</p>
                            <p className="mt-0.5 text-xs text-slate-500">2 days ago</p>
                        </div>
                        <span
                            className="text-sm tracking-tight text-amber-500"
                            role="img"
                            aria-label="5 out of 5 stars"
                        >
                            ★★★★★
                        </span>
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-700">
                        The biryani was fragrant and perfectly spiced, and the staff made us feel like family. We will
                        definitely be back for the weekend special.
                    </p>
                </li>

                <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300">
                    <div className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-full bg-emerald-50 font-semibold text-emerald-700">
                            R
                        </span>
                        <div className="flex-1">
                            <p className="font-semibold leading-tight text-slate-900">Rahul Menon</p>
                            <p className="mt-0.5 text-xs text-slate-500">1 week ago</p>
                        </div>
                        <span
                            className="text-sm tracking-tight text-amber-500"
                            role="img"
                            aria-label="4 out of 5 stars"
                        >
                            ★★★★<span className="text-slate-200">★</span>
                        </span>
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-700">
                        Great food and a warm atmosphere. Service was a little slow at peak hour, but the dessert made
                        up for the wait.
                    </p>
                </li>

                <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300">
                    <div className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-full bg-emerald-50 font-semibold text-emerald-700">
                            S
                        </span>
                        <div className="flex-1">
                            <p className="font-semibold leading-tight text-slate-900">Sneha Nair</p>
                            <p className="mt-0.5 text-xs text-slate-500">3 weeks ago</p>
                        </div>
                        <span
                            className="text-sm tracking-tight text-amber-500"
                            role="img"
                            aria-label="5 out of 5 stars"
                        >
                            ★★★★★
                        </span>
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-700">
                        Fresh ingredients, generous portions and beautiful plating. The seafood platter is a must-try.
                    </p>
                </li>

                <li className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-slate-300">
                    <div className="flex items-center gap-3">
                        <span className="grid size-10 place-items-center rounded-full bg-emerald-50 font-semibold text-emerald-700">
                            J
                        </span>
                        <div className="flex-1">
                            <p className="font-semibold leading-tight text-slate-900">Joseph Mathew</p>
                            <p className="mt-0.5 text-xs text-slate-500">1 month ago</p>
                        </div>
                        <span
                            className="text-sm tracking-tight text-amber-500"
                            role="img"
                            aria-label="3 out of 5 stars"
                        >
                            ★★★<span className="text-slate-200">★★</span>
                        </span>
                    </div>
                    <p className="mt-3.5 text-sm leading-relaxed text-slate-700">
                        Tasty food overall, though the place got quite noisy. A good option for a casual family dinner.
                    </p>
                </li>
            </ul>
        </div>
    );
}