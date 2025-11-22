import { useTripDetails } from "../../../app/hooks/useTripDetails";

export function useTripDetailsController() {
  const {
    openDestinationModal,
    trip,
    isError,
    isFetching,
    isDestinationModalOpen,
    isExpenseModalOpen,
    isItineraryModalOpen,
  } = useTripDetails();

  return {
    openDestinationModal,
    trip,
    isError,
    isFetching,
    isDestinationModalOpen,
    isExpenseModalOpen,
    isItineraryModalOpen,
  };
}
