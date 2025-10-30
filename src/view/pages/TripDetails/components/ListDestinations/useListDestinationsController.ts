import { useMutation, useQueryClient } from "@tanstack/react-query";

import toast from "react-hot-toast";
import { useTripDetails } from "../../../../../app/hooks/useTripDetails";
import { destinationsService } from "../../../../../app/services/destinationsService";

export function useListDestinationsController() {
  const { trip, openDestinationModal, closeDestinationModal } = useTripDetails();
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
      queryClient.invalidateQueries({ queryKey: ["trip", tripId] });
    } catch {
      toast.error("Failed to delete destination");
    }
  };

  return { deleteDestination, openDestinationModal };
}
