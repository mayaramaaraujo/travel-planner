import { parseISO } from "date-fns";
import { httpClient } from "../httpClient";
import type { DestinationResponse } from "./types";

interface listDestinationsParams {
  tripId: string;
}

export async function listDestinations(params: listDestinationsParams) {
  const { data } = await httpClient.get<DestinationResponse[]>("/destinations", { params });

  const destinationsWithDateObjects = data.map((d) => ({
    ...d,
    startDate: parseISO(d.startDate),
    endDate: parseISO(d.endDate),
  }));

  return destinationsWithDateObjects;
}
