import { httpClient } from "../httpClient";
import type { TripResponse } from "./types";

export const listTrips = async () => {
  const { data } = await httpClient.get<TripResponse[]>("/trips");
  return data;
};
