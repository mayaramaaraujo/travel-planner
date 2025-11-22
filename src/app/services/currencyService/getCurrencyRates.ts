import { frankfurterHttpClient } from "../frankfurterHttpClient";

export interface CurrencyRatesResponse {
  amount: number;
  base: string;
  date: string;
  rates: Record<string, number>;
}

export async function getCurrencyRates(from: string, to: string) {
  const { data } = await frankfurterHttpClient.get<CurrencyRatesResponse>(
    `latest?base=${from}&symbols=${to}`,
  );
  return data;
}
