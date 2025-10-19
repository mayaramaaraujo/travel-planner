import { parseISO } from "date-fns";
import { httpClient } from "../httpClient";
import type { TripResponse } from "./types";

export const getTrip = async (id: string) => {
  const { data } = await httpClient.get<TripResponse>(`/trips/${id}`);
  return {
    ...data,
    startDate: parseISO(data.startDate),
    endDate: parseISO(data.endDate),
    destinations: data.destinations?.map((destination) => ({
      ...destination,
      startDate: parseISO(destination.startDate),
      endDate: parseISO(destination.endDate),
    })),
  };
};
