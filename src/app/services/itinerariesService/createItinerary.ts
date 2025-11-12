import { httpClient } from "../httpClient";

export interface CreateItineraryParams {
  destinationId: string;
  itineraryCategoryId: string;
  startTime: string;
  endTime: string;
  title: string;
  location?: string;
  notes?: string;
}

export async function createItinerary(params: CreateItineraryParams) {
  const { data } = await httpClient.post<CreateItineraryParams>("/itineraries", params);
  return data;
}
