import { httpClient } from "../httpClient";

interface SignInParams {
  email: string;
  password: string;
}

export async function signIn(params: SignInParams) {
  const { data } = await httpClient.post<{ accessToken: string }>("/auth/sign-in", params);
  return data;
}
