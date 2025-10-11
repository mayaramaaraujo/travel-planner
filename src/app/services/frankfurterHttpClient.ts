import axios from "axios";

export const frankfurterHttpClient = axios.create({
  baseURL: import.meta.env.VITE_CURRENCY_API_URL,
});
