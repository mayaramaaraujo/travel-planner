import { useContext } from "react";
import { TripDetailsContext } from "../contexts/TripDetailsContext";

export function useTripDetails() {
  return useContext(TripDetailsContext);
}
