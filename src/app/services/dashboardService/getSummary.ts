import { httpClient } from "../httpClient";

interface DashboardSummaryResponse {
  totalTrips: number;
  totalDestinations: number;
  totalSpent: number;
  totalActivities: number;
}

export const getSummary = async () => {
  const { data } = await httpClient.get<DashboardSummaryResponse>("/dashboard/summary");
  return data;
};
