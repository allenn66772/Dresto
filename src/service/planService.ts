import { API } from "../lib/api"

export const getAllplans=async()=>{
    const response=await API.get("/get/plans")
    return response.data
}