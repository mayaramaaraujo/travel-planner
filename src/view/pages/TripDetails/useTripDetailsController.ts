import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { tripsService } from "../../../app/services/tripsService";

export function useTripDetailsController() {
  const { id } = useParams<{ id: string }>();

  const {
    data: trip,
    isFetching,
    isError,
    isSuccess,
  } = useQuery({
    queryKey: ["trips", id],
    queryFn: () => tripsService.getTrip(id!),
    enabled: !!id,
  });

  return {
    trip,
    tripId: id ? id : "",
    isFetching,
    isError,
    isSuccess,
  };
}
