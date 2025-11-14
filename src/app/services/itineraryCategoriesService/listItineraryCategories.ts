import { httpClient } from "../httpClient";
import type { ItineraryCategoriesResponse } from "./types";

export async function listItineraryCategories() {
  const { data } = await httpClient.get<ItineraryCategoriesResponse>("/itinerary-categories");
  return data;
}
