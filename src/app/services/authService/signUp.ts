import { httpClient } from "../httpClient";

export interface SignUpParams {
  fullName: string;
  email: string;
  password: string;
}

export interface SignUpResponse {
  accessToken: string;
}

export async function signUp(params: SignUpParams) {
  const { data } = await httpClient.post<SignUpResponse>("/auth/sign-up", params);
  return data;
}
