import { httpClient } from "../httpClient";
import type { ExpenseResponse } from "./types";

export interface ListExpensesParams {
  itineraryId: string;
}

export async function listExpenses(params: ListExpensesParams) {
  const { data } = await httpClient.get<ExpenseResponse[]>(`/expenses`, { params });
  return data;
}
