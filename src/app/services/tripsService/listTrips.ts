import { httpClient } from "../httpClient";

export interface ListTripResponse {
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
  const { data } = await httpClient.get<ListTripResponse[]>("/trips");
  return data;
};
