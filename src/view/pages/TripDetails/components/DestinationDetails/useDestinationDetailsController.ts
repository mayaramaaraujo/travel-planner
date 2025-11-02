import { addDays, differenceInDays, isSameDay } from "date-fns";
import { useState } from "react";
import { useTripDetails } from "../../../../../app/hooks/useTripDetails";
import type { DestinationResponse } from "../../../../../app/services/destinationsService/types";

export function useDestinationDetailsController(destination: DestinationResponse) {
  const { openItineraryModal } = useTripDetails();

  const { startDate, endDate } = destination;

  const startDateObj = new Date(startDate);
  const endDateObj = new Date(endDate);
  const duration = isSameDay(startDateObj, endDateObj)
    ? 1
    : differenceInDays(endDateObj, startDateObj) + 1;

  const dates = Array.from({ length: duration }, (_, index) => ({
    date: addDays(startDateObj, index),
    day: index + 1,
  }));

  const [selectedDayNumber, setSelectedDayNumber] = useState<number>(1);

  const handleDateSelect = (day: number) => {
    setSelectedDayNumber(day);
  };

  return {
    openItineraryModal,
    selectedDayNumber,
    handleDateSelect,
    dates,
  };
}
