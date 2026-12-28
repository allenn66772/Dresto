import { API, customerAPI } from "../lib/api"
import type { OwnerReviewResponse, PostReviewPayload } from "../types/review.types"

export const getOwnerReviewAPI=async(restaurantId:string):Promise<OwnerReviewResponse>=>{
    const response=await API.get<OwnerReviewResponse>(`/hotel/review/${restaurantId}`)
    return response.data
}
export const postReviewAPI=async(payload:PostReviewPayload)=>{
    const response=await customerAPI.post("/submit/review", payload)
    return response.data
}