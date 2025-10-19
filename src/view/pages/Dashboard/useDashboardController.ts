import { useQuery } from "@tanstack/react-query";
import { differenceInDays, startOfDay } from "date-fns";
import { useDashboard } from "../../../app/hooks/useDashboard";
import { dashboardService } from "../../../app/services/dashboardService";
import { tripsService } from "../../../app/services/tripsService";

export function useDashboardController() {
  const {
    isError,
    isFetching,
    isSuccess,
    data: trips,
  } = useQuery({
    queryKey: ["trips", "list"],
    queryFn: () => tripsService.listTrips(),
  });

  const { data: dashboardSummary, isFetching: isFetchingDashboardSummary } = useQuery({
    queryKey: ["dashboard", "summary"],
    queryFn: () => dashboardService.getSummary(),
  });

  const today = startOfDay(new Date());
  const nextTrip = trips?.find((trip) => new Date(trip.startDate) > today);
  const daysUntilNextTrip = nextTrip ? differenceInDays(nextTrip.startDate, today) : 0;

  const { userLocale } = useDashboard();

  return {
    isError,
    isFetching,
    isSuccess,
    trips: trips ?? [],
    nextTrip,
    daysUntilNextTrip,
    userLocale,
    dashboardSummary,
    isFetchingDashboardSummary,
  };
}
