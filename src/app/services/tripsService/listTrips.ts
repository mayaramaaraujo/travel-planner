import { httpClient } from "../httpClient";

export interface TripResponse {
  id: string;
  userId: string;
  title: string;
  currency: string;
  totalBudget: number;
  startDate: string;
  endDate: string;
  destinations?: any[];
}

export const listTrips = async () => {
  const { data } = await httpClient.get<TripResponse[]>("/trips");
  return data;
};
