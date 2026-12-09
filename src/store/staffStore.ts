import { create } from "zustand";

import type {
    Staff,
    CreateStaffRequest,
} from "../types/staff.types";
import { addStaff, deleteStaffAPI, getStaff, updateStaffstatus } from "../service/staffService";



interface StaffState {
    staff: Staff[];
    loading: boolean;
    error: string | null;

    fetchStaff: (branchId: string) => Promise<void>;

    addStaff: (
        branchId: string,
        data: CreateStaffRequest
    ) => Promise<Staff>;

    changeStaffStatus: (
        branchId: string,
        staffId: string,
        status: "active" | "revoked"
    ) => Promise<Staff>;

    removeStaff: (
        branchId: string,
        staffId: string
    ) => Promise<void>;
}

export const useStaffStore = create<StaffState>((set) => ({
    staff: [],
    loading: false,
    error: null,

    // Fetch staff accounts
    fetchStaff: async (branchId) => {
        try {
            set({ loading: true, error: null });

            const response = await getStaff(branchId);

            set({
                staff: response.staff,
            });
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Failed to fetch staff";

            set({ error: message });
            throw error;
        } finally {
            set({ loading: false });
        }
    },

    // Create staff account
    addStaff: async (branchId, data) => {
        try {
            set({ loading: true, error: null });

            const response = await addStaff(branchId, data);

            const newStaff: Staff = response.staff;

            set((state) => ({
                staff: [...state.staff, newStaff],
            }));

            return newStaff;
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Failed to create staff account";

            set({ error: message });
            throw error;
        } finally {
            set({ loading: false });
        }
    },

    // Update staff status
    changeStaffStatus: async (branchId, staffId, status) => {
        try {
            set({ loading: true, error: null });

            const response = await updateStaffstatus(
                branchId,
                staffId,
                status
            );

            const updatedStaff: Staff = response.staff;

            set((state) => ({
                staff: state.staff.map((member) =>
                    String(member.id) === String(staffId)
                        ? updatedStaff
                        : member
                ),
            }));

            return updatedStaff;
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Failed to update staff status";

            set({ error: message });
            throw error;
        } finally {
            set({ loading: false });
        }
    },

    // Delete staff account
    removeStaff: async (branchId, staffId) => {
        try {
            set({ loading: true, error: null });

            await deleteStaffAPI(branchId, staffId);

            set((state) => ({
                staff: state.staff.filter(
                    (member) =>
                        String(member.id) !== String(staffId)
                ),
            }));
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Failed to delete staff account";

            set({ error: message });
            throw error;
        } finally {
            set({ loading: false });
        }
    },
}));