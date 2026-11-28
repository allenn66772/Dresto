import React, { useEffect, useState } from "react";
import { useRestaurantStore } from "../features/restuarant/restaurant.store";


interface AddRestaurantModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

interface FormState {
  restaurant_name: string;
  location: string;
  email: string;
  cuisine: string;
  phone: string;
  fssai_reg_no: string;
  gstin: string;
  image: File | null;
}

const initialFormState: FormState = {
  restaurant_name: "",
  location: "",
  email: "",
  cuisine: "",
  phone: "",
  fssai_reg_no: "",
  gstin: "",
  image: null,
};

export const AddRestaurantModal: React.FC<AddRestaurantModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { addRestaurant, loading, error } = useRestaurantStore();
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !loading) onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, loading, onClose]);

  if (!isOpen) return null;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData((prev) => ({ ...prev, image: files?.[0] ?? null }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (
      !formData.restaurant_name.trim() ||
      !formData.location.trim() ||
      !formData.email.trim() ||
      !formData.cuisine.trim() ||
      !formData.phone.trim() ||
      !formData.fssai_reg_no.trim() ||
      !formData.gstin.trim() ||
      !formData.image
    ) {
      setValidationError("All fields including restaurant image are required.");
      return;
    }

    try {
      await addRestaurant({
        restaurant_name: formData.restaurant_name,
        location: formData.location,
        email: formData.email,
        cuisine: formData.cuisine,
        phone: formData.phone,
        fssai_reg_no: formData.fssai_reg_no,
        gstin: formData.gstin,
        image: formData.image,
      });

      setFormData(initialFormState);
      onSuccess?.();
      onClose();
    } catch {
      // Backend error message is displayed from store `error`
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-restaurant-modal-title"
      onClick={() => {
        if (!loading) onClose();
      }}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-gray-200 bg-white p-6 shadow-xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between border-b border-gray-100 pb-4">
          <div>
            <h2
              id="add-restaurant-modal-title"
              className="text-xl font-semibold text-gray-900"
            >
              Add New Restaurant
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Provide restaurant details, FSSAI/GSTIN, and a cover image.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-600 disabled:opacity-50"
          >
            ✕
          </button>
        </div>

        {(validationError || error) && (
          <div className="mb-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {validationError || error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="restaurant_name"
                className="block text-sm font-medium text-gray-700"
              >
                Restaurant Name <span className="text-red-500">*</span>
              </label>
              <input
                id="restaurant_name"
                name="restaurant_name"
                type="text"
                required
                value={formData.restaurant_name}
                onChange={handleChange}
                placeholder="Spice Route Kitchen"
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="cuisine"
                className="block text-sm font-medium text-gray-700"
              >
                Cuisine(s) <span className="text-red-500">*</span>
              </label>
              <input
                id="cuisine"
                name="cuisine"
                type="text"
                required
                value={formData.cuisine}
                onChange={handleChange}
                placeholder="North Indian, Mughlai"
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="location"
              className="block text-sm font-medium text-gray-700"
            >
              Location <span className="text-red-500">*</span>
            </label>
            <input
              id="location"
              name="location"
              type="text"
              required
              value={formData.location}
              onChange={handleChange}
              placeholder="Indiranagar, Bengaluru"
              className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email <span className="text-red-500">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="contact@restaurant.in"
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-gray-700"
              >
                Phone (10 digits) <span className="text-red-500">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                maxLength={10}
                value={formData.phone}
                onChange={handleChange}
                placeholder="9876543210"
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="fssai_reg_no"
                className="block text-sm font-medium text-gray-700"
              >
                FSSAI Reg. No. (14 digits) <span className="text-red-500">*</span>
              </label>
              <input
                id="fssai_reg_no"
                name="fssai_reg_no"
                type="text"
                required
                maxLength={14}
                value={formData.fssai_reg_no}
                onChange={handleChange}
                placeholder="12345678901234"
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2 text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>

            <div>
              <label
                htmlFor="gstin"
                className="block text-sm font-medium text-gray-700"
              >
                GSTIN <span className="text-red-500">*</span>
              </label>
              <input
                id="gstin"
                name="gstin"
                type="text"
                required
                maxLength={15}
                value={formData.gstin}
                onChange={handleChange}
                placeholder="29ABCDE1234F1Z5"
                className="mt-1.5 w-full rounded-lg border border-gray-300 px-3.5 py-2 uppercase text-sm text-gray-900 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="image"
              className="block text-sm font-medium text-gray-700"
            >
              Restaurant Image <span className="text-red-500">*</span>
            </label>
            <input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              required
              onChange={handleChange}
              className="mt-1.5 block w-full text-sm text-gray-600 file:mr-4 file:rounded-lg file:border-0 file:bg-orange-50 file:px-4 file:py-2 file:text-sm file:font-medium file:text-orange-700 hover:file:bg-orange-100"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-gray-100 pt-5">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-50 disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-lg bg-orange-600 px-5 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-orange-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Saving..." : "Add Restaurant"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRestaurantModal;