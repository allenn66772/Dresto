
import { useCallback, useEffect, useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import {
  Search,
  UtensilsCrossed,
  Loader2,
  AlertCircle,
  RefreshCw,
  Bell,
  X,
  Droplets,
  Receipt,
  HandHelping,
  MoreHorizontal,
  Send,
  CheckCircle2,
  Clock,
  ChevronDown,
  MessageSquareWarning,
  Star,
} from "lucide-react";

import { useCustomerSessionStore } from "../store/customerSessionStore";
import {
  getUserMenuAPI,
  type CustomerMenuItem,
} from "../service/CustomerService";
import { createAssistanceRequest } from "../service/assistanceService";
import type { AssistanceRequestType } from "../types/assistance.types";
import FeedbackModal from "./FeedbackModal";

type FoodFilter = "all" | "veg" | "non-veg";
type SortOrder = "default" | "low" | "high";

const allowedTypes: AssistanceRequestType[] = [
  "water",
  "bill",
  "condiments",
  "assistance",
  "other",
];

const assistanceOptions: {
  value: AssistanceRequestType;
  label: string;
  description: string;
  icon: typeof Droplets;
}[] = [
    {
      value: "water",
      label: "Water",
      description: "Request drinking water",
      icon: Droplets,
    },
    {
      value: "bill",
      label: "Bill",
      description: "Request your bill",
      icon: Receipt,
    },
    {
      value: "condiments",
      label: "Condiments",
      description: "Sauces, tissues, or extras",
      icon: MoreHorizontal,
    },
    {
      value: "assistance",
      label: "Assistance",
      description: "Need help from our staff",
      icon: HandHelping,
    },
    {
      value: "other",
      label: "Other",
      description: "Make another request",
      icon: MoreHorizontal,
    },
  ];

// Resolve relative image paths against the backend server.
const getImageUrl = (imageUrl?: string | null): string | null => {
  if (!imageUrl?.trim()) return null;

  const path = imageUrl.trim();
  const backendUrl = import.meta.env.VITE_SERVER_URL;

  if (!backendUrl) {
    console.error("VITE_SERVER_URL is not configured");
    return null;
  }

  try {
    const backendOrigin = new URL(backendUrl).origin;

    // Handle absolute URLs.
    if (/^https?:\/\//i.test(path)) {
      const parsedUrl = new URL(path);

      // Replace localhost with the configured backend host.
      if (
        parsedUrl.hostname === "localhost" ||
        parsedUrl.hostname === "127.0.0.1"
      ) {
        return `${backendOrigin}${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`;
      }

      return path;
    }

    // Handle relative paths such as uploads/menu/image.png
    const normalizedPath = path
      .replace(/\\/g, "/")
      .replace(/^\/+/, "");

    return `${backendOrigin}/${normalizedPath}`;
  } catch (error) {
    console.error("Invalid menu image URL:", path, error);
    return null;
  }
};

// Image component with a fallback when the image cannot load.
function MenuItemImage({
  imageUrl,
  itemName,
}: {
  imageUrl?: string | null;
  itemName: string;
}) {
  const [failed, setFailed] = useState(false);

  const resolvedUrl = getImageUrl(imageUrl);

  if (!resolvedUrl || failed) {
    return (
      <div className="flex aspect-[4/3] w-full items-center justify-center bg-zinc-900 text-zinc-600">
        <UtensilsCrossed className="h-8 w-8" />
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-900">
      <img
        src={resolvedUrl}
        alt={itemName}
        loading="lazy"
        className="h-full w-full object-cover transition duration-300 hover:scale-105"
        onError={() => {
          console.error("Menu image failed to load:", resolvedUrl);
          setFailed(true);
        }}
      />
    </div>
  );
}

const UserMenuView = () => {
  const { token } = useParams<{ token: string }>();
  const [feedbackOpen, setFeedbackOpen] = useState(false);

  const [feedbackType, setFeedbackType] =
    useState<"review" | "complaint" | null>(null);

  const {
    validateQR,
    sessionToken,
    loading: sessionLoading,
    error: sessionError,
    restaurant,
    table,
  } = useCustomerSessionStore();

  const [menuItems, setMenuItems] = useState<CustomerMenuItem[]>([]);
  const [menuLoading, setMenuLoading] = useState(false);
  const [menuError, setMenuError] = useState("");

  const [search, setSearch] = useState("");
  const [foodFilter, setFoodFilter] = useState<FoodFilter>("all");
  const [sortOrder, setSortOrder] = useState<SortOrder>("default");

  const [showRequestSheet, setShowRequestSheet] = useState(false);
  const [requestType, setRequestType] =
    useState<AssistanceRequestType>("water");
  const [requestDetails, setRequestDetails] = useState("");
  const [requestLoading, setRequestLoading] = useState(false);
  const [requestError, setRequestError] = useState("");
  const [requestSuccess, setRequestSuccess] = useState("");

  // Validate QR and establish customer session.
  useEffect(() => {
    if (!token) return;

    validateQR(token);
  }, [token, validateQR]);

  // Fetch menu after session establishment.
  const fetchMenu = useCallback(async () => {
    if (!sessionToken || !restaurant?.branchId) return;

    try {
      setMenuLoading(true);
      setMenuError("");

      const response = await getUserMenuAPI(
        restaurant.branchId,
        sessionToken
      );

      setMenuItems(response.menu ?? []);
    } catch (error) {
      console.error("Menu fetch error:", error);
      setMenuError("Unable to load the menu. Please try again.");
    } finally {
      setMenuLoading(false);
    }
  }, [sessionToken, restaurant?.branchId]);

  useEffect(() => {
    fetchMenu();
  }, [fetchMenu]);

  // Search, filter and sort menu.
  const filteredMenu = useMemo(() => {
    let result = [...menuItems];

    if (search.trim()) {
      const query = search.trim().toLowerCase();

      result = result.filter(
        (item) =>
          item.item_name?.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query) ||
          item.category?.toLowerCase().includes(query)
      );
    }

    if (foodFilter === "veg") {
      result = result.filter(
        (item) => item.food_type?.toLowerCase() === "veg"
      );
    }

    if (foodFilter === "non-veg") {
      result = result.filter(
        (item) => item.food_type?.toLowerCase() === "non-veg"
      );
    }

    if (sortOrder === "low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sortOrder === "high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return result;
  }, [menuItems, search, foodFilter, sortOrder]);

  // Submit customer assistance request.
  const handleAssistanceRequest = async () => {
    if (!sessionToken) {
      setRequestError(
        "Your table session is not active. Please scan the QR again."
      );
      return;
    }

    if (!allowedTypes.includes(requestType)) {
      setRequestError("Please select a valid request type.");
      return;
    }

    if (requestType === "other" && !requestDetails.trim()) {
      setRequestError("Please describe what you need.");
      return;
    }

    try {
      setRequestLoading(true);
      setRequestError("");
      setRequestSuccess("");

      await createAssistanceRequest(sessionToken, {
        request_type: requestType,
        details: requestDetails.trim() || undefined,
      });

      setRequestSuccess("Your request has been sent to the staff!");
      setRequestDetails("");
    } catch (error) {
      console.error("Assistance request error:", error);
      setRequestError("Unable to send your request. Please try again.");
    } finally {
      setRequestLoading(false);
    }
  };

  // Session loading.
  if (sessionLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-black text-white">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p className="text-sm text-zinc-400">
          Connecting to your table...
        </p>
      </div>
    );
  }

  // Invalid session.
  if (sessionError || !sessionToken) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black p-6 text-white">
        <div className="w-full max-w-sm rounded-2xl border border-zinc-800 bg-zinc-950 p-7 text-center">
          <AlertCircle className="mx-auto mb-4 h-12 w-12 text-red-500" />

          <h2 className="text-xl font-semibold">
            Unable to connect
          </h2>

          <p className="mt-2 text-sm text-zinc-400">
            {sessionError || "This QR code or table session is invalid."}
          </p>

          <p className="mt-4 text-xs text-zinc-600">
            Please scan the table QR code again or contact restaurant staff.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pb-28 text-white">

      {/* Restaurant header */}
      {/* Restaurant header */}
      <header className="border-b border-zinc-800 bg-zinc-950">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-5">

          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-zinc-800">
              <UtensilsCrossed className="h-6 w-6 text-zinc-400" />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-xl font-bold">
                {restaurant?.name || "Restaurant Menu"}
              </h1>

              <p className="text-sm text-zinc-400">
                {table?.tableNo ? `Table ${table.tableNo}` : "Welcome"}
              </p>
            </div>
          </div>

          {/* Feedback dropdown */}
          <div className="relative shrink-0">

            <button
              type="button"
              onClick={() => setFeedbackOpen((prev) => !prev)}
              className="flex items-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2.5 text-sm font-medium text-white transition hover:border-orange-500 hover:bg-zinc-800 sm:px-4"
            >
              <MessageSquareWarning className="h-4 w-4 text-orange-400" />
              <span>Feedback</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform ${feedbackOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            {feedbackOpen && (
              <div className="absolute right-0 top-full z-40 mt-2 w-56 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 p-1.5 shadow-2xl">

                <button
                  type="button"
                  onClick={() => {
                    setFeedbackOpen(false);
                    setFeedbackType("review");
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
                >
                  <Star className="h-5 w-5 text-amber-400" />
                  <span>Write a Review</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setFeedbackOpen(false);
                    setFeedbackType("complaint");
                  }}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
                >
                  <MessageSquareWarning className="h-5 w-5 text-orange-400" />
                  <span>Submit a Complaint</span>
                </button>

              </div>
            )}
          </div>

        </div>
      </header>

      <main className="mx-auto max-w-6xl px-3 py-5 sm:px-5 sm:py-7">

        {/* Menu heading */}
        <div className="mb-5">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Explore
          </p>

          <h2 className="mt-1 text-3xl font-bold">
            Our Menu
          </h2>

          <p className="mt-2 text-sm text-zinc-400">
            Discover something delicious.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-zinc-500" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search dishes..."
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 py-3 pl-12 pr-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-zinc-500"
          />
        </div>

        {/* Filters */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {(
            [
              ["all", "All"],
              ["veg", "Veg"],
              ["non-veg", "Non-Veg"],
            ] as [FoodFilter, string][]
          ).map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setFoodFilter(value)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${foodFilter === value
                  ? "bg-white text-black"
                  : "border border-zinc-800 bg-zinc-950 text-zinc-400 hover:text-white"
                }`}
            >
              {label}
            </button>
          ))}

          <div className="relative ml-auto">
            <select
              value={sortOrder}
              onChange={(e) =>
                setSortOrder(e.target.value as SortOrder)
              }
              className="max-w-full appearance-none rounded-full border border-zinc-800 bg-zinc-950 py-2 pl-3 pr-8 text-xs text-zinc-300 outline-none sm:text-sm"
            >
              <option value="default">Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
            </select>

            <ChevronDown className="pointer-events-none absolute right-2 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
          </div>
        </div>

        {/* Menu loading */}
        {menuLoading && (
          <div className="flex justify-center py-16">
            <Loader2 className="h-7 w-7 animate-spin text-zinc-400" />
          </div>
        )}

        {/* Menu error */}
        {!menuLoading && menuError && (
          <div className="rounded-xl border border-red-900/50 bg-red-950/20 p-5">
            <div className="flex items-center gap-2 text-red-400">
              <AlertCircle className="h-5 w-5 shrink-0" />
              <p className="text-sm">{menuError}</p>
            </div>

            <button
              type="button"
              onClick={fetchMenu}
              className="mt-4 flex items-center gap-2 text-sm text-white hover:text-zinc-300"
            >
              <RefreshCw className="h-4 w-4" />
              Try again
            </button>
          </div>
        )}

        {/* Menu items */}
        {!menuLoading && !menuError && (
          <>
            {filteredMenu.length === 0 ? (
              <div className="rounded-2xl border border-zinc-800 bg-zinc-950 px-5 py-16 text-center">
                <UtensilsCrossed className="mx-auto h-9 w-9 text-zinc-600" />

                <h3 className="mt-4 font-semibold">
                  No dishes found
                </h3>

                <p className="mt-2 text-sm text-zinc-500">
                  Try changing your search or filters.
                </p>
              </div>
            ) : (
              // Two columns on mobile, two on tablet, three on desktop.
              <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
                {filteredMenu.map((item) => {
                  const isVeg =
                    item.food_type?.toLowerCase() === "veg";

                  return (
                    <article
                      key={item.id}
                      className="min-w-0 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 transition hover:border-zinc-700 sm:rounded-2xl"
                    >
                      <MenuItemImage
                        imageUrl={item.image_url}
                        itemName={item.item_name}
                      />

                      <div className="p-2.5 sm:p-4">
                        <div className="flex min-w-0 items-start justify-between gap-1.5">
                          <div className="min-w-0">
                            <div className="flex items-start gap-1.5">
                              <span
                                className={`mt-1 h-2 w-2 shrink-0 rounded-sm border ${isVeg
                                    ? "border-green-500 bg-green-500"
                                    : "border-red-500 bg-red-500"
                                  }`}
                              />

                              <h3 className="line-clamp-2 text-sm font-semibold leading-5 text-white sm:text-base">
                                {item.item_name}
                              </h3>
                            </div>

                            {item.category && (
                              <p className="mt-1 truncate text-[10px] text-zinc-500 sm:text-xs">
                                {item.category}
                              </p>
                            )}
                          </div>

                          <p className="shrink-0 text-xs font-bold text-white sm:text-sm">
                            ₹{Number(item.price).toFixed(2)}
                          </p>
                        </div>

                        {item.description && (
                          <p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-400 sm:text-sm">
                            {item.description}
                          </p>
                        )}

                        {!item.is_available && (
                          <p className="mt-2 text-[10px] font-semibold text-red-400 sm:text-xs">
                            Currently unavailable
                          </p>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </main>

      {/* Fixed Request Service button */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-zinc-800 bg-black/95 p-3 backdrop-blur sm:p-4">
        <div className="mx-auto max-w-6xl">
          <button
            type="button"
            onClick={() => {
              setRequestError("");
              setRequestSuccess("");
              setShowRequestSheet(true);
            }}
            className="flex w-full items-center justify-center gap-3 rounded-xl bg-white px-5 py-4 font-semibold text-black transition hover:bg-zinc-200 active:scale-[0.99]"
          >
            <Bell className="h-5 w-5" />
            Request Service
          </button>
        </div>
      </div>

      {/* Request Service bottom sheet */}
      {showRequestSheet && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80 p-0 backdrop-blur-sm sm:items-center sm:p-4">
          <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden rounded-t-3xl border border-zinc-800 bg-zinc-950 p-5 sm:rounded-2xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">
                  Request Service
                </h2>

                <p className="mt-1 text-sm text-zinc-400">
                  How can our staff help you?
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowRequestSheet(false)}
                disabled={requestLoading}
                className="rounded-full border border-zinc-800 p-2 text-zinc-400 transition hover:bg-zinc-800 hover:text-white"
                aria-label="Close request form"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {requestSuccess ? (
              <div className="py-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                  <CheckCircle2 className="h-9 w-9 text-green-500" />
                </div>

                <h3 className="mt-5 text-lg font-semibold">
                  Request sent!
                </h3>

                <p className="mt-2 text-sm text-zinc-400">
                  {requestSuccess}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setShowRequestSheet(false);
                    setRequestSuccess("");
                  }}
                  className="mt-6 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-black"
                >
                  Done
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-3">
                  {assistanceOptions.map((option) => {
                    const Icon = option.icon;
                    const selected = requestType === option.value;

                    return (
                      <button
                        type="button"
                        key={option.value}
                        onClick={() => {
                          setRequestType(option.value);
                          setRequestError("");
                        }}
                        className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${selected
                            ? "border-white bg-white/10"
                            : "border-zinc-800 bg-black hover:border-zinc-600"
                          }`}
                      >
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${selected
                              ? "bg-white text-black"
                              : "bg-zinc-900 text-zinc-400"
                            }`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <p className="font-medium text-white">
                            {option.label}
                          </p>

                          <p className="mt-1 text-xs text-zinc-500">
                            {option.description}
                          </p>
                        </div>

                        <span
                          className={`h-4 w-4 shrink-0 rounded-full border ${selected
                              ? "border-white bg-white ring-2 ring-white ring-offset-2 ring-offset-zinc-950"
                              : "border-zinc-600"
                            }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {requestType === "other" && (
                  <div className="mt-5">
                    <label
                      htmlFor="request-details"
                      className="mb-2 block text-sm font-medium text-zinc-300"
                    >
                      Describe your request
                    </label>

                    <textarea
                      id="request-details"
                      value={requestDetails}
                      onChange={(e) =>
                        setRequestDetails(e.target.value)
                      }
                      maxLength={500}
                      rows={3}
                      placeholder="Tell us what you need..."
                      className="w-full resize-none rounded-xl border border-zinc-800 bg-black p-4 text-sm text-white outline-none placeholder:text-zinc-600 focus:border-zinc-500"
                    />

                    <p className="mt-1 text-right text-xs text-zinc-600">
                      {requestDetails.length}/500
                    </p>
                  </div>
                )}

                {requestError && (
                  <div className="mt-4 flex items-start gap-2 rounded-xl border border-red-900/50 bg-red-950/20 p-3 text-sm text-red-400">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    {requestError}
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleAssistanceRequest}
                  disabled={requestLoading}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-4 font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {requestLoading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Sending request...
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5" />
                      Send Request
                    </>
                  )}
                </button>

                <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-zinc-600">
                  <Clock className="h-3.5 w-3.5" />
                  Our staff will be notified of your request.
                </p>
              </>
            )}
          </div>
        </div>
      )}

      {/* Customer Feedback Modal */}
      {feedbackType && (
        <FeedbackModal
          type={feedbackType}
          onClose={() => setFeedbackType(null)}
        />
      )}
    </div>
  );
};

export default UserMenuView;
