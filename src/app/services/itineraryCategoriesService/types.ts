export interface ItineraryResponse {
  id: string;
  title: string;
  destinationId: string;
  itineraryCategoryId: string;
  startTime: Date;
  endTime: Date;
  location: string | null;
  createdAt: Date;
  updatedAt: Date;
  notes: string | null;
}

export interface ItineraryCategory {
  id: string;
  name: string;
}
