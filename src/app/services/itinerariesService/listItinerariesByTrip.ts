import { httpClient } from "../httpClient";
import type { Itinerary } from "./types";

interface ListItinerariesByTripParams {
  tripId: string;
}

export const listItinerariesByTrip = async (
  params: ListItinerariesByTripParams,
): Promise<Itinerary[]> => {
  const { data } = await httpClient.get<Itinerary[]>("/itineraries/by-trip", { params });
  return data;
};
