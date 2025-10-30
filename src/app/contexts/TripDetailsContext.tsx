import { useQuery } from "@tanstack/react-query";
import { createContext, useState } from "react";
import { useParams } from "react-router-dom";
import { tripsService } from "../services/tripsService";
import type { TripResponse } from "../services/tripsService/types";

interface TripDetailsContext {
  trip: TripResponse | undefined;
  isDestinationModalOpen: boolean;
  openDestinationModal(): void;
  closeDestinationModal(): void;
  isFetching: boolean;
  isError: boolean;
  isSuccess: boolean;
}

export const TripDetailsContext = createContext({} as TripDetailsContext);

export default function TripDetailsProvider({ children }: { children: React.ReactNode }) {
  const { id } = useParams<{ id: string }>();
  const [isDestinationModalOpen, setIsDestinationModalOpen] = useState(false);

  function openDestinationModal() {
    setIsDestinationModalOpen(true);
  }

  function closeDestinationModal() {
    setIsDestinationModalOpen(false);
  }

  const { data, isFetching, isError, isSuccess } = useQuery({
    queryKey: ["trip", id],
    queryFn: () => tripsService.getTrip(id!),
    enabled: !!id,
  });

  return (
    <TripDetailsContext.Provider
      value={{
        trip: data,
        isFetching,
        isError,
        isSuccess,
        isDestinationModalOpen,
        openDestinationModal,
        closeDestinationModal,
      }}
    >
      {children}
    </TripDetailsContext.Provider>
  );
}
