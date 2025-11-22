import { httpClient } from "../httpClient";

export interface CreateExpenseParams {
  itineraryId: string;
  amount: number;
  currency: string;
  date: string;
  description?: string;
}

export async function createExpense(params: CreateExpenseParams) {
  const { data } = await httpClient.post<CreateExpenseParams>("/expenses", params);
  return data;
}
