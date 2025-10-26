import { httpClient } from "../httpClient";
import type { TripResponse } from "./types";

export const getTrip = async (id: string): Promise<TripResponse> => {
  const { data } = await httpClient.get<TripResponse>(`/trips/${id}`);
  return data;
};
