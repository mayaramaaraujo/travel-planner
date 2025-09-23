import { httpClient } from "../httpClient";

interface SignUpParams {
  fullName: string;
  email: string;
  password: string;
}

export async function signUp(params: SignUpParams) {
  const { data } = await httpClient.post<{ accessToken: string }>("/auth/sign-up", params);
  return data;
}
