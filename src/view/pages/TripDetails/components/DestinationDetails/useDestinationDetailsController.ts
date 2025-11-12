import { useQuery } from "@tanstack/react-query";
import { eachDayOfInterval, format } from "date-fns";
import { useState } from "react";
import { useTripDetails } from "../../../../../app/hooks/useTripDetails";
import type { DestinationResponse } from "../../../../../app/services/destinationsService/types";
import { itinerariesService } from "../../../../../app/services/itinerariesService";
import type { ItineraryResponse } from "../../../../../app/services/itinerariesService/types";

export function useDestinationDetailsController(destination: DestinationResponse) {
  const { openItineraryModal } = useTripDetails();

  const { startDate, endDate } = destination;

  const startDateObj = new Date(startDate);
  const endDateObj = new Date(endDate);

  const days = eachDayOfInterval({
    start: startDateObj,
    end: endDateObj,
  });

  const [selectedDate, setSelectedDate] = useState<Date>(startDateObj);

  const { data: itineraries, refetch } = useQuery({
    queryKey: ["itineraries", "all", destination.id],
    queryFn: () => itinerariesService.listItineraries({ destinationId: destination.id }),
    enabled: !!destination.id,
  });

  const itinerariesByDate = itineraries
    ? itineraries.reduce((acc, it) => {
        const dateKey = format(new Date(it.startTime), "yyyy-MM-dd");
        if (!acc[dateKey]) {
          acc[dateKey] = [];
        }
        acc[dateKey].push(it);
        return acc;
      }, {} as Record<string, ItineraryResponse[]>)
    : {};

  const handleDateSelect = (date: Date) => {
    setSelectedDate(date);
    refetch();
  };

  return {
    openItineraryModal,
    selectedDate,
    handleDateSelect,
    days,
    itineraries: itineraries ?? [],
    itinerariesByDate,
  };
}
