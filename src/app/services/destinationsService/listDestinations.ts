import { httpClient } from "../httpClient";
import type { DestinationResponse } from "./types";

interface listDestinationsParams {
  tripId: string;
}

export async function listDestinations(params: listDestinationsParams) {
  const { data } = await httpClient.get<DestinationResponse[]>("/destinations", { params });
  return data;
}
