import { httpClient } from "../httpClient";
import type { Itinerary } from "./types";

interface ListItinerariesParams {
  destinationId: string;
}

export const listItineraries = async (params: ListItinerariesParams): Promise<Itinerary[]> => {
  const { data } = await httpClient.get<Itinerary[]>("/itineraries", { params });
  return data;
};
