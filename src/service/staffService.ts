import { API } from "../lib/api"
import type { CreateStaffRequest } from "../types/staff.types"

export const addStaff = async (branchId: string, data: CreateStaffRequest) => {
    const response = await API.post(`/branches/${branchId}/staff`, data)
    return response.data
}

export const getStaff = async (branchId: string) => {
    const response = await API.get(`/branches/${branchId}/staff`)
    console.log(response.data);
    return response.data
    
    
}

export const updateStaffstatus=async(branchId:string,staffId:string,status:"active" | "revoked")=>{
    const response=await API.patch(`/branches/${branchId}/staff/${staffId}/status`,{status})
    return response.data
}

export const deleteStaffAPI=async(branchId:string,staffId:string)=>{
    const response=await API.delete(`/branches/${branchId}/staff/${staffId}`)
    return response.data
}