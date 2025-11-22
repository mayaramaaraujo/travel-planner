import { useQuery } from "@tanstack/react-query";
import { createContext, useState } from "react";
import { useParams } from "react-router-dom";
import { tripsService } from "../services/tripsService";
import type { TripResponse } from "../services/tripsService/types";

interface TripDetailsContext {
  trip: TripResponse;
  isDestinationModalOpen: boolean;
  isItineraryModalOpen: boolean;
  isExpenseModalOpen: boolean;
  openDestinationModal(): void;
  closeDestinationModal(): void;
  openItineraryModal(destinationId: string, date: Date): void;
  closeItineraryModal(): void;
  openExpenseModal(itineraryId: string): void;
  closeExpenseModal(): void;
  currentDestinationDate?: Date;
  currentDestinationId?: string;
  currentItineraryId?: string;
  isFetching: boolean;
  isError: boolean;
  isSuccess: boolean;
}

export const TripDetailsContext = createContext({} as TripDetailsContext);

export default function TripDetailsProvider({ children }: { children: React.ReactNode }) {
  const { id } = useParams<{ id: string }>();
  const [isDestinationModalOpen, setIsDestinationModalOpen] = useState(false);
  const [isItineraryModalOpen, setIsItineraryModalOpen] = useState(false);
  const [isExpenseModalOpen, setIsExpenseModalOpen] = useState(false);
  const [currentDestinationDate, setCurrentDestinationDate] = useState<Date | undefined>();
  const [currentDestinationId, setCurrentDestinationId] = useState<string | undefined>();
  const [currentItineraryId, setCurrentItineraryId] = useState<string | undefined>();

  function openDestinationModal() {
    setIsDestinationModalOpen(true);
  }

  function closeDestinationModal() {
    setIsDestinationModalOpen(false);
  }

  function openItineraryModal(destinationId: string, date: Date) {
    setIsItineraryModalOpen(true);
    setCurrentDestinationDate(date);
    setCurrentDestinationId(destinationId);
  }

  function closeItineraryModal() {
    setIsItineraryModalOpen(false);
    setCurrentDestinationDate(undefined);
    setCurrentDestinationId(undefined);
  }

  function openExpenseModal(itineraryId: string) {
    setCurrentItineraryId(itineraryId);
    setIsExpenseModalOpen(true);
  }

  function closeExpenseModal() {
    setCurrentItineraryId(undefined);
    setIsExpenseModalOpen(false);
  }

  const { data, isFetching, isError, isSuccess } = useQuery({
    queryKey: ["trip", id],
    queryFn: () => tripsService.getTrip(id!),
    enabled: !!id,
  });

  if (!data) {
    return;
  }

  return (
    <TripDetailsContext.Provider
      value={{
        trip: data,
        isFetching,
        isError,
        isSuccess,
        isDestinationModalOpen,
        isItineraryModalOpen,
        isExpenseModalOpen,
        openDestinationModal,
        closeDestinationModal,
        openItineraryModal,
        closeItineraryModal,
        openExpenseModal,
        closeExpenseModal,
        currentDestinationDate,
        currentDestinationId,
        currentItineraryId,
      }}
    >
      {children}
    </TripDetailsContext.Provider>
  );
}
