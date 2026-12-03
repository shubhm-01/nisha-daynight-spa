export type GuestReview = { author: string; area?: string; rating: number; text: string; source: "google" };
export const reviews: GuestReview[] = [];

// Populate only from genuine, permissioned or publicly verifiable guest feedback.
