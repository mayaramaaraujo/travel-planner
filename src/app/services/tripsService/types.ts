import type { DestinationResponse } from "../destinationsService/types";

export interface TripResponse {
  id: string;
  userId: string;
  title: string;
  currency: string;
  totalBudget: number;
  startDate: string;
  endDate: string;
  description?: string;
  destinations: DestinationResponse[];
}
