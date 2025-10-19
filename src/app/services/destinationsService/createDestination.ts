import { httpClient } from "../httpClient";
import type { DestinationResponse } from "./types";

export interface CreateDestinationParams {
  tripId: string;
  city: string;
  country: string;
  startDate: string;
  endDate: string;
  notes?: string;
}

export async function createDestination(params: CreateDestinationParams) {
  const { data } = await httpClient.post<DestinationResponse>("/destinations", params);
  return data;
}
