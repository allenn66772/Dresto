export interface GenerateQRResponse {
    success: boolean;
    message: string;
    table: QRTable;
    qrCode: string;
}

export interface QRTable {
    id: string;
    table_no: string;
}

export interface QRState {
    qrCodes: Record<string, GenerateQRResponse>;
    loading: boolean;
    error: string | null;

    generateQR: (
        branchId: string,
        tableId: string
    ) => Promise<void>;

    regenerateQr: (
        branchId: string,
        tableId: string
    ) => Promise<void>;

    clearQR: (tableId: string) => void;
}