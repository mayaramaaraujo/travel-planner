import { httpClient } from "../httpClient";

export async function deleteDestination(destinationId: string) {
  const { data } = await httpClient.delete(`/destinations/${destinationId}`);
  return data;
}
