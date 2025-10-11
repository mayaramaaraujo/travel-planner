import { frankfurterHttpClient } from "../frankfurterHttpClient";

export interface CurrenciesResponse {
  [currencyCode: string]: string;
}

export interface Currency {
  code: string;
  name: string;
}

export const getCurrencySymbols = async (): Promise<Currency[]> => {
  const { data } = await frankfurterHttpClient.get<CurrenciesResponse>("/currencies");

  return Object.entries(data).map(([code, name]) => ({
    code,
    name,
  }));
};
