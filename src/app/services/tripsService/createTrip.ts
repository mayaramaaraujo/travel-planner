import { httpClient } from "../httpClient";

export interface CreateTripParams {
  title: string;
  totalBudget: number;
  currency: string;
  startDate: string;
  endDate: string;
}

export interface CreateTripResponse {
  id: string;
  userId: string;
  title: string;
  currency: string;
  totalBudget: number;
  startDate: string;
  endDate: string;
}

export async function createTrip(params: CreateTripParams) {
  const { data } = await httpClient.post<CreateTripResponse>("/trips", params);
  return data;
}
