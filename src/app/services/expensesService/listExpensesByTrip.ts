import { httpClient } from "../httpClient";
import type { ExpenseResponse } from "./types";

export interface ListExpensesByTrip {
  tripId: string;
}

export async function listExpensesByTrip(params: ListExpensesByTrip) {
  const { data } = await httpClient.get<ExpenseResponse[]>(`/expenses/by-trip`, { params });
  return data;
}
