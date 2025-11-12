import { httpClient } from "../httpClient";
import type { ItineraryResponse } from "./types";

interface ListItinerariesParams {
  destinationId: string;
}

export const listItineraries = async (
  params: ListItinerariesParams,
): Promise<ItineraryResponse[]> => {
  const { data } = await httpClient.get<ItineraryResponse[]>("/itineraries", { params });
  return data;
};
