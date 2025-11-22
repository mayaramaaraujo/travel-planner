import { httpClient } from "../httpClient";
import type { Itinerary } from "./types";

interface ItineraryParams {
  itineraryId: string;
}

export const getItinerary = async (params: ItineraryParams): Promise<Itinerary> => {
  const { data } = await httpClient.get<Itinerary>(`/itineraries/${params.itineraryId}`);
  return data;
};
