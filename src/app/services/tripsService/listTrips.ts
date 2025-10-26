import { httpClient } from "../httpClient";
import type { TripResponse } from "./types";

export const listTrips = async (): Promise<TripResponse[]> => {
  const { data } = await httpClient.get<TripResponse[]>("/trips");
  return data;
};
