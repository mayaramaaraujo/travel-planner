import { httpClient } from "../httpClient";

export interface CreateItineraryParams {
  destinationId: string;
  itineraryCategoryId: string;
  startTime: Date;
  endTime: Date;
  title: string;
  location?: string;
  notes?: string;
}

export async function createItinerary(params: CreateItineraryParams) {
  const { data } = await httpClient.post<any>("/itineraries", params);
  console.log(data);
  return data;
}
