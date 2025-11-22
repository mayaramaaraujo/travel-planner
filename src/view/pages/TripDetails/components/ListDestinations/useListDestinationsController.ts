import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import toast from "react-hot-toast";
import { useTripDetails } from "../../../../../app/hooks/useTripDetails";
import { destinationsService } from "../../../../../app/services/destinationsService";

export function useListDestinationsController() {
  const { trip, openDestinationModal, closeDestinationModal, openItineraryModal } =
    useTripDetails();
  const queryClient = useQueryClient();

  const tripId = trip?.id!;

  const { mutateAsync } = useMutation({
    mutationFn: async (destinationId: string) => {
      return destinationsService.deleteDestination(destinationId);
    },
    onSuccess: () => closeDestinationModal(),
  });

  const deleteDestination = async (destinationId: string) => {
    try {
      await mutateAsync(destinationId);
      toast.success("Destination was deleted successfully.");
      queryClient.invalidateQueries({ queryKey: ["destinations", "all", tripId] });
      queryClient.invalidateQueries({ queryKey: ["expenses", "byTrip", tripId] });
      queryClient.invalidateQueries({ queryKey: ["trip", tripId] });
    } catch {
      toast.error("Failed to delete destination");
    }
  };

  const { data, isFetching, isError, isSuccess } = useQuery({
    queryKey: ["destinations", "all", tripId],
    queryFn: () => destinationsService.listDestinations({ tripId }),
    enabled: !!tripId,
  });

  return {
    destinations: data ?? [],
    isFetching,
    isError,
    isSuccess,
    deleteDestination,
    openDestinationModal,
    openItineraryModal,
  };
}
