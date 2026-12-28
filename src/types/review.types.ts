export interface RestaurantReview {
    id: number;
    customer_name: string | null;
    rating: number;
    review_message: string | null;
    created_at: string;
    table_no: number | null;
}

export interface ReviewSummary {
    total_reviews: number;
    average_rating: number;
    five_star: number;
    four_star: number;
    three_star: number;
    two_star: number;
    one_star: number;
}

export interface ReviewRestaurant {
    id: number;
    restaurant_name: string;
}

export interface OwnerReviewResponse {
    success: boolean;
    restaurant: ReviewRestaurant;
    summary: ReviewSummary;
    reviews: RestaurantReview[];
}

export interface PostReviewPayload {
    rating: number;
    reviewMessage?: string;
    customerName?: string;
}
export interface PostReviewResponse {
    success: boolean;
    message: string;
    review: RestaurantReview;
}