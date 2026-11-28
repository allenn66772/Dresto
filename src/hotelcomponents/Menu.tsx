import { useState } from "react";

export default function Menu() {
  const [activeCat, setActiveCat] = useState("All");
  const [vegOnly, setVegOnly] = useState(false);

  const pillBase =
    "rounded-full border px-4 py-1.5 text-sm font-medium transition";
  const pillActive =
    "border-emerald-600 bg-emerald-600 text-white shadow-xs";
  const pillIdle =
    "border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50";

  const cardClass =
    "group overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-900 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:shadow-md";

  return (
    <div className="p-5 sm:p-7">
      {/* Filter Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCat("All")}
            aria-pressed={activeCat === "All"}
            className={`${pillBase} ${activeCat === "All" ? pillActive : pillIdle}`}
          >
            All
          </button>
          <button
            type="button"
            onClick={() => setActiveCat("Starters")}
            aria-pressed={activeCat === "Starters"}
            className={`${pillBase} ${activeCat === "Starters" ? pillActive : pillIdle}`}
          >
            Starters
          </button>
          <button
            type="button"
            onClick={() => setActiveCat("Mains")}
            aria-pressed={activeCat === "Mains"}
            className={`${pillBase} ${activeCat === "Mains" ? pillActive : pillIdle}`}
          >
            Mains
          </button>
          <button
            type="button"
            onClick={() => setActiveCat("Breads")}
            aria-pressed={activeCat === "Breads"}
            className={`${pillBase} ${activeCat === "Breads" ? pillActive : pillIdle}`}
          >
            Breads
          </button>
          <button
            type="button"
            onClick={() => setActiveCat("Desserts")}
            aria-pressed={activeCat === "Desserts"}
            className={`${pillBase} ${activeCat === "Desserts" ? pillActive : pillIdle}`}
          >
            Desserts
          </button>
        </div>

        <label className="flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => setVegOnly(e.target.checked)}
            className="size-4 rounded accent-emerald-600"
          />
          <span>Veg only</span>
        </label>
      </div>

      {/* Menu Cards Grid */}
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {/* Card 1 */}
        <li className={cardClass}>
          <div className="overflow-hidden bg-slate-100">
            <img
              src="https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80"
              alt="Malabar Chicken Dum Biryani"
              loading="lazy"
              className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex items-start justify-between gap-3 p-4">
            <div className="flex items-start gap-3">
              <span
                title="Non-vegetarian"
                className="mt-1 grid size-4 shrink-0 place-items-center rounded-[3px] border-2 border-red-600"
              >
                <span className="size-2 rounded-full bg-red-600" />
              </span>
              <div>
                <h3 className="text-base font-semibold leading-snug text-slate-900">
                  Malabar Chicken Dum Biryani
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Fragrant kaima rice slow-cooked with spiced chicken, caramelized onions, and ghee.
                </p>
              </div>
            </div>
            <span className="shrink-0 text-base font-bold text-slate-900">
              ₹340
            </span>
          </div>
        </li>

        {/* Card 2 */}
        <li className={cardClass}>
          <div className="overflow-hidden bg-slate-100">
            <img
              src="https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80"
              alt="Paneer Tikka Masala"
              loading="lazy"
              className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex items-start justify-between gap-3 p-4">
            <div className="flex items-start gap-3">
              <span
                title="Vegetarian"
                className="mt-1 grid size-4 shrink-0 place-items-center rounded-[3px] border-2 border-emerald-600"
              >
                <span className="size-2 rounded-full bg-emerald-600" />
              </span>
              <div>
                <h3 className="text-base font-semibold leading-snug text-slate-900">
                  Paneer Tikka Masala
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Char-grilled cottage cheese cubes simmered in a rich roasted tomato and bell pepper gravy.
                </p>
              </div>
            </div>
            <span className="shrink-0 text-base font-bold text-slate-900">
              ₹290
            </span>
          </div>
        </li>

        {/* Card 3 (Monogram fallback) */}
        <li className={cardClass}>
          <div className="overflow-hidden">
            <div className="grid h-44 place-items-center bg-gradient-to-br from-emerald-50 to-emerald-100 text-5xl font-bold text-emerald-700 transition duration-300 group-hover:scale-105">
              A
            </div>
          </div>
          <div className="flex items-start justify-between gap-3 p-4">
            <div className="flex items-start gap-3">
              <span
                title="Vegetarian"
                className="mt-1 grid size-4 shrink-0 place-items-center rounded-[3px] border-2 border-emerald-600"
              >
                <span className="size-2 rounded-full bg-emerald-600" />
              </span>
              <div>
                <h3 className="text-base font-semibold leading-snug text-slate-900">
                  Appam &amp; Vegetable Stew
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Lacy fermented rice hoppers paired with mild coconut milk and seasonal garden vegetables.
                </p>
              </div>
            </div>
            <span className="shrink-0 text-base font-bold text-slate-900">
              ₹210
            </span>
          </div>
        </li>

        {/* Card 4 */}
        <li className={cardClass}>
          <div className="overflow-hidden bg-slate-100">
            <img
              src="https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80"
              alt="Crispy Pepper Prawns"
              loading="lazy"
              className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex items-start justify-between gap-3 p-4">
            <div className="flex items-start gap-3">
              <span
                title="Non-vegetarian"
                className="mt-1 grid size-4 shrink-0 place-items-center rounded-[3px] border-2 border-red-600"
              >
                <span className="size-2 rounded-full bg-red-600" />
              </span>
              <div>
                <h3 className="text-base font-semibold leading-snug text-slate-900">
                  Crispy Pepper Prawns
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Tossed with crushed Tellicherry black pepper, curry leaves, garlic, and shallots.
                </p>
              </div>
            </div>
            <span className="shrink-0 text-base font-bold text-slate-900">
              ₹390
            </span>
          </div>
        </li>

        {/* Card 5 */}
        <li className={cardClass}>
          <div className="overflow-hidden bg-slate-100">
            <img
              src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=800&q=80"
              alt="Butter Garlic Naan"
              loading="lazy"
              className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex items-start justify-between gap-3 p-4">
            <div className="flex items-start gap-3">
              <span
                title="Vegetarian"
                className="mt-1 grid size-4 shrink-0 place-items-center rounded-[3px] border-2 border-emerald-600"
              >
                <span className="size-2 rounded-full bg-emerald-600" />
              </span>
              <div>
                <h3 className="text-base font-semibold leading-snug text-slate-900">
                  Butter Garlic Naan
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Tandoor-baked leavened flatbread brushed with roasted garlic butter and fresh coriander.
                </p>
              </div>
            </div>
            <span className="shrink-0 text-base font-bold text-slate-900">
              ₹75
            </span>
          </div>
        </li>

        {/* Card 6 */}
        <li className={cardClass}>
          <div className="overflow-hidden bg-slate-100">
            <img
              src="https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=800&q=80"
              alt="Warm Gulab Jamun"
              loading="lazy"
              className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
            />
          </div>
          <div className="flex items-start justify-between gap-3 p-4">
            <div className="flex items-start gap-3">
              <span
                title="Vegetarian"
                className="mt-1 grid size-4 shrink-0 place-items-center rounded-[3px] border-2 border-emerald-600"
              >
                <span className="size-2 rounded-full bg-emerald-600" />
              </span>
              <div>
                <h3 className="text-base font-semibold leading-snug text-slate-900">
                  Warm Gulab Jamun
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  Soft khoya dumplings soaked in cardamom-rose sugar syrup, served warm with pistachios.
                </p>
              </div>
            </div>
            <span className="shrink-0 text-base font-bold text-slate-900">
              ₹150
            </span>
          </div>
        </li>
      </ul>
    </div>
  );
}