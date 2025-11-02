import { httpClient } from "../httpClient";
import type { ItineraryCategory } from "../itineraryCategoriesService/types";

export interface MeResponse {
  fullName: string;
  email: string;
  itineraryCategories: ItineraryCategory[];
}

export async function me() {
  const { data } = await httpClient.get<MeResponse>("/users/me");
  return data;
}
