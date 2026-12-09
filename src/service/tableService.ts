import { API } from "../lib/api"
import type { TableRequest } from "../types/table.types"

export const getAllTables=async(branchId:string)=>{
    const response=await API.get(`/branches/${branchId}/tables`)
    return response.data
}

export const AddTables=async(branchId:string,data:TableRequest)=>{
    const response=await API.post(`/branches/${branchId}/tables`,data)
    return response.data

}

export const updateTable=async(branchId:string,tableId:string,data:TableRequest)=>{
    const response=await API.patch(`/branches/${branchId}/tables/${tableId}`,data)
    return response.data

}

export const deleteTable=async(branchId:string,tableId:string)=>{
    const response=await API.delete(`/branches/${branchId}/tables/${tableId}`)
    return response.data

}

export const toggleTableAvailability=async(branchId:string,tableId:string)=>{
    const response=await API.patch(`/branches/${branchId}/tables/${tableId}/toggle-availability`)
    return response.data

}