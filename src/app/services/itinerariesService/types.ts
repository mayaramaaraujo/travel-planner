export interface Itinerary {
  id: string;
  title: string;
  destinationId: string;
  startTime: Date;
  endTime: Date;
  location: string | null;
  createdAt: Date;
  updatedAt: Date;
  notes: string | null;
  tripId: string;
  itineraryCategory: {
    id: string;
    name: string;
    color: string;
  };
}
