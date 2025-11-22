import { createItinerary } from "./createItinerary";
import { getItinerary } from "./getItinerary";
import { listItineraries } from "./listItineraries";
import { listItinerariesByTrip } from "./listItinerariesByTrip";

export const itinerariesService = {
  createItinerary,
  listItineraries,
  listItinerariesByTrip,
  getItinerary,
};
