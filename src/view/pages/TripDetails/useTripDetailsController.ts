import { useTripDetails } from "../../../app/hooks/useTripDetails";

export function useTripDetailsController() {
  const { openDestinationModal, trip, isError, isFetching } = useTripDetails();

  return {
    openDestinationModal,
    trip,
    isError,
    isFetching,
  };
}
