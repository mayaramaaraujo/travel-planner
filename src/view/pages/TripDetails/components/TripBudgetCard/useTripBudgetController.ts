import { useQuery } from "@tanstack/react-query";

import { differenceInDays } from "date-fns";
import { useDashboard } from "../../../../../app/hooks/useDashboard";
import { useTripDetails } from "../../../../../app/hooks/useTripDetails";
import { itinerariesService } from "../../../../../app/services/itinerariesService";
import { formatCurrency } from "../../../../../app/utils/formatCurrency";

export function useTripBudgetController() {
  const { trip } = useTripDetails();
  const { userLocale } = useDashboard();

  const { data, isError, isSuccess } = useQuery({
    queryKey: ["itineraries", "byTrip", trip?.id],
    queryFn: () => itinerariesService.listItinerariesByTrip({ tripId: trip.id }),
    enabled: !!trip.id,
  });

  const destinationsCount = trip.destinations.length;
  const totalDays = differenceInDays(trip.endDate, trip.startDate);
  const totalItineraries = !isError && isSuccess ? data.length : 0;
  const totalBudgetFormatted = formatCurrency(userLocale, trip.currency, trip.totalBudget);

  return {
    destinationsCount,
    totalDays,
    totalItineraries,
    totalBudget: totalBudgetFormatted,
  };
}
