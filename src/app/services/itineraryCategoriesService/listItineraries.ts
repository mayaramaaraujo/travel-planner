import { httpClient } from "../httpClient";

export async function listItineraryCategories() {
  const { data } = await httpClient.get<any>("/itinerary-categories");
  console.log("data: ", data);
  return data;
}
