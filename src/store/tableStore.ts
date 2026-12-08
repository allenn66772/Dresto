import { create } from "zustand";
import type { RestaurantTable, TableRequest } from "../types/table.types";
import { AddTables, deleteTable, getAllTables, toggleTableAvailability, updateTable } from "../service/tableService";




interface TableState {
    tables: RestaurantTable[];
    loading: boolean;
    error: string | null;

    fetchTables: (branchId: string) => Promise<void>;

    addNewTable: (
        branchId: string,
        data: TableRequest
    ) => Promise<RestaurantTable>;

    editTable: (
        branchId: string,
        tableId: string,
        data: Partial<TableRequest>
    ) => Promise<RestaurantTable>;

    removeTable: (
        branchId: string,
        tableId: string
    ) => Promise<void>;

    toggleAvailability: (
        branchId: string,
        tableId: string
    ) => Promise<RestaurantTable>;
}

export const useTableStore = create<TableState>((set) => ({
    tables: [],
    loading: false,
    error: null,

    // Fetch all tables
    fetchTables: async (branchId) => {
        try {
            set({ loading: true, error: null });

            const response = await getAllTables(branchId);

            set({ tables: response.tables });
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Failed to fetch tables";

            set({ error: message });
            throw error;
        } finally {
            set({ loading: false });
        }
    },

    // Add a new table
    addNewTable: async (branchId, data) => {
        try {
            set({ loading: true, error: null });

            const response = await AddTables(branchId, data);

            const newTable: RestaurantTable = response.table;

            set((state) => ({
                tables: [...state.tables, newTable]
            }));

            return newTable;
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Failed to add table";

            set({ error: message });
            throw error;
        } finally {
            set({ loading: false });
        }
    },

    // Update table details
    editTable: async (branchId, tableId, data) => {
        try {
            set({ loading: true, error: null });

            const response = await updateTable(
                branchId,
                tableId,
                data as TableRequest
            );

            const updatedTable: RestaurantTable = response.table;

            set((state) => ({
                tables: state.tables.map((table) =>
                    String(table.id) === String(tableId)
                        ? updatedTable
                        : table
                )
            }));

            return updatedTable;
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Failed to update table";

            set({ error: message });
            throw error;
        } finally {
            set({ loading: false });
        }
    },

    // Delete table
    removeTable: async (branchId, tableId) => {
        try {
            set({ loading: true, error: null });

            await deleteTable(branchId, tableId);

            set((state) => ({
                tables: state.tables.filter(
                    (table) => String(table.id) !== String(tableId)
                )
            }));
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Failed to delete table";

            set({ error: message });
            throw error;
        } finally {
            set({ loading: false });
        }
    },

    // Toggle availability
    toggleAvailability: async (branchId, tableId) => {
        try {
            set({ loading: true, error: null });

            const response = await toggleTableAvailability(
                branchId,
                tableId
            );

            const updatedTable: RestaurantTable = response.table;

            set((state) => ({
                tables: state.tables.map((table) =>
                    String(table.id) === String(tableId)
                        ? updatedTable
                        : table
                )
            }));

            return updatedTable;
        } catch (error: any) {
            const message =
                error.response?.data?.message ||
                "Failed to toggle table availability";

            set({ error: message });
            throw error;
        } finally {
            set({ loading: false });
        }
    }
}));
