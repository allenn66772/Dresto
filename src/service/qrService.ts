import { API } from "../lib/api"
import type { GenerateQRResponse } from "../types/qr.types"

export const generateTableQr=async(branchId:string,tableId:string):Promise<GenerateQRResponse>=>{
    const response=await API.post(`/branches/${branchId}/tables/${tableId}/qr`)
    return response.data
}

export const regenerateTableQr=async(branchId:string,tableId:string):Promise<GenerateQRResponse>=>{
    const response=await API.post(`/branches/${branchId}/tables/${tableId}/qr/regenerate`)
    return response.data
}