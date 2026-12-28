
import { useState } from "react";
import type { FormEvent } from "react";
import {
    X,
    MessageSquareWarning,
    Star,
    Loader2,
    CheckCircle2
} from "lucide-react";

import type { ComplaintType } from "../types/ComplaintTypes";
import { useComplaintStore } from "../store/useComplaintStore";
import { useReviewStore } from "../store/reviewStore";


type FeedbackType = "review" | "complaint";

interface FeedbackModalProps {
    type: FeedbackType;
    onClose: () => void;
}

const complaintTypes: {
    value: ComplaintType;
    label: string;
}[] = [
    { value: "food_quality", label: "Food Quality" },
    { value: "service", label: "Service" },
    { value: "cleanliness", label: "Cleanliness" },
    { value: "billing", label: "Billing" },
    { value: "staff_behavior", label: "Staff Behaviour" },
    { value: "ambience", label: "Ambience" },
    { value: "other", label: "Other" }
];

export default function FeedbackModal({
    type,
    onClose
}: FeedbackModalProps) {
    // Shared fields
    const [customerName, setCustomerName] = useState("");

    // Review fields
    const [rating, setRating] = useState(5);
    const [reviewMessage, setReviewMessage] = useState("");

    // Complaint fields
    const [complaintType, setComplaintType] =
        useState<ComplaintType>("service");
    const [subject, setSubject] = useState("");
    const [description, setDescription] = useState("");

    // Complaint store
    const {
        submitComplaint,
        loading: complaintLoading,
        error: complaintError,
        success: complaintSuccess,
        resetComplaintState
    } = useComplaintStore();

    // Review store
    const {
        submitReview,
        loading: reviewLoading,
        error: reviewError,
        success: reviewSuccess,
        resetReviewState
    } = useReviewStore();

    const loading =
        type === "review" ? reviewLoading : complaintLoading;

    const error =
        type === "review" ? reviewError : complaintError;

    const success =
        type === "review" ? reviewSuccess : complaintSuccess;

    const handleSubmit = async (
        e: FormEvent<HTMLFormElement>
    ) => {
        e.preventDefault();

        if (type === "review") {
            await submitReview({
                customerName: customerName.trim() || undefined,
                rating,
                reviewMessage: reviewMessage.trim()
            });
        } else {
            await submitComplaint({
                customerName: customerName.trim() || undefined,
                complaintType,
                subject: subject.trim(),
                description: description.trim()
            });
        }
    };

    const handleClose = () => {
        resetReviewState();
        resetComplaintState();
        onClose();
    };

    const isReview = type === "review";

    const title = isReview
        ? "Write a Review"
        : "Submit a Complaint";

    const subtitle = isReview
        ? "Share your dining experience with us."
        : "Tell us about the issue you experienced. We'll share it with the restaurant.";

    const successTitle = isReview
        ? "Review Submitted"
        : "Complaint Submitted";

    const successMessage = isReview
        ? "Thank you for sharing your experience. Your feedback means a lot to us."
        : "Thank you for letting us know. The restaurant has received your complaint.";

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
            onClick={handleClose}
        >
            <div
                className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-white/10 bg-neutral-950 p-5 text-white shadow-2xl sm:p-7"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={handleClose}
                    className="absolute top-5 right-5 rounded-full p-2 text-neutral-400 transition hover:bg-white/10 hover:text-white"
                    aria-label="Close feedback modal"
                >
                    <X className="size-5" />
                </button>

                {/* Success state */}
                {success ? (
                    <div className="py-8 text-center">
                        <CheckCircle2 className="mx-auto size-14 text-emerald-400" />

                        <h2 className="mt-4 text-xl font-bold">
                            {successTitle}
                        </h2>

                        <p className="mt-2 text-sm text-neutral-400">
                            {successMessage}
                        </p>

                        <button
                            type="button"
                            onClick={handleClose}
                            className="mt-6 rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                        >
                            Done
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <div className="mb-6">
                            <div className="mb-3 flex size-12 items-center justify-center rounded-2xl bg-orange-500/15 text-orange-400">
                                {isReview ? (
                                    <Star className="size-6" />
                                ) : (
                                    <MessageSquareWarning className="size-6" />
                                )}
                            </div>

                            <h2 className="text-2xl font-bold">
                                {title}
                            </h2>

                            <p className="mt-1 text-sm text-neutral-400">
                                {subtitle}
                            </p>
                        </div>

                        <form
                            onSubmit={handleSubmit}
                            className="space-y-4"
                        >
                            {/* Customer name */}
                            <div>
                                <label className="mb-2 block text-sm font-medium text-neutral-300">
                                    Your name
                                    <span className="ml-1 text-neutral-500">
                                        (Optional)
                                    </span>
                                </label>

                                <input
                                    type="text"
                                    maxLength={100}
                                    value={customerName}
                                    onChange={(e) =>
                                        setCustomerName(e.target.value)
                                    }
                                    placeholder="Enter your name"
                                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-neutral-500 focus:border-orange-500"
                                />
                            </div>

                            {/* REVIEW FORM */}
                            {isReview ? (
                                <>
                                    {/* Rating */}
                                    <div>
                                        <label className="mb-3 block text-sm font-medium text-neutral-300">
                                            Your rating
                                        </label>

                                        <div className="flex items-center gap-2">
                                            {[1, 2, 3, 4, 5].map((value) => (
                                                <button
                                                    key={value}
                                                    type="button"
                                                    onClick={() =>
                                                        setRating(value)
                                                    }
                                                    aria-label={`Rate ${value} stars`}
                                                    className="transition hover:scale-110"
                                                >
                                                    <Star
                                                        className={`size-8 ${
                                                            value <= rating
                                                                ? "fill-amber-400 text-amber-400"
                                                                : "text-neutral-600"
                                                        }`}
                                                    />
                                                </button>
                                            ))}
                                        </div>

                                        <p className="mt-2 text-xs text-neutral-500">
                                            {rating} out of 5 stars
                                        </p>
                                    </div>

                                    {/* Review message */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-neutral-300">
                                            Your review
                                        </label>

                                        <textarea
                                            required
                                            minLength={1}
                                            maxLength={1000}
                                            rows={4}
                                            value={reviewMessage}
                                            onChange={(e) =>
                                                setReviewMessage(e.target.value)
                                            }
                                            placeholder="Tell us about your experience..."
                                            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-neutral-500 focus:border-orange-500"
                                        />

                                        <p className="mt-1 text-right text-xs text-neutral-500">
                                            {reviewMessage.length}/1000
                                        </p>
                                    </div>
                                </>
                            ) : (
                                <>
                                    {/* COMPLAINT FORM */}

                                    {/* Complaint category */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-neutral-300">
                                            Complaint category
                                        </label>

                                        <select
                                            value={complaintType}
                                            onChange={(e) =>
                                                setComplaintType(
                                                    e.target.value as ComplaintType
                                                )
                                            }
                                            className="w-full rounded-xl border border-white/10 bg-neutral-900 px-4 py-3 text-sm text-white outline-none focus:border-orange-500"
                                        >
                                            {complaintTypes.map((item) => (
                                                <option
                                                    key={item.value}
                                                    value={item.value}
                                                >
                                                    {item.label}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Subject */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-neutral-300">
                                            Subject
                                        </label>

                                        <input
                                            type="text"
                                            required
                                            maxLength={150}
                                            value={subject}
                                            onChange={(e) =>
                                                setSubject(e.target.value)
                                            }
                                            placeholder="Briefly describe the issue"
                                            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-neutral-500 focus:border-orange-500"
                                        />
                                    </div>

                                    {/* Description */}
                                    <div>
                                        <label className="mb-2 block text-sm font-medium text-neutral-300">
                                            Description
                                        </label>

                                        <textarea
                                            required
                                            minLength={1}
                                            maxLength={3000}
                                            rows={4}
                                            value={description}
                                            onChange={(e) =>
                                                setDescription(e.target.value)
                                            }
                                            placeholder="Explain what happened..."
                                            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-neutral-500 focus:border-orange-500"
                                        />

                                        <p className="mt-1 text-right text-xs text-neutral-500">
                                            {description.length}/3000
                                        </p>
                                    </div>
                                </>
                            )}

                            {/* Error */}
                            {error && (
                                <div className="rounded-xl border border-rose-500/20 bg-rose-500/10 p-3 text-sm text-rose-400">
                                    {error}
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={
                                    loading ||
                                    (isReview && !reviewMessage.trim()) ||
                                    (!isReview &&
                                        (!subject.trim() ||
                                            !description.trim()))
                                }
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-4 py-3 font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="size-4 animate-spin" />
                                        Submitting...
                                    </>
                                ) : isReview ? (
                                    "Submit Review"
                                ) : (
                                    "Submit Complaint"
                                )}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
}
