import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { tripsService } from "../../../app/services/tripsService";

export function useDashboardController() {
  const navigate = useNavigate();

  function navigateToNewTrip() {
    navigate("/new-trip");
  }

  const { isError, isFetching, isSuccess, data } = useQuery({
    queryKey: ["trips", "list"],
    queryFn: () => tripsService.listTrips(),
    staleTime: Infinity,
  });

  return { navigateToNewTrip, isError, isFetching, data, isSuccess, trips: data };
}
