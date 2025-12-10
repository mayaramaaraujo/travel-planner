import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endOfDay, startOfDay } from "date-fns";
import { useMemo, useState } from "react";
import type { Matcher } from "react-day-picker";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod";
import { useTripDetails } from "../../../../../app/hooks/useTripDetails";
import { destinationsService } from "../../../../../app/services/destinationsService";
import type { CreateDestinationParams } from "../../../../../app/services/destinationsService/createDestination";

import statesAndCitiesJson from "../../../../../assets/data/cities.json";
import countries from "../../../../../assets/data/countries.json";

type City = {
  name: string;
  state_name: string;
  country_name: string;
};

const statesAndCities = statesAndCitiesJson as unknown as City[];

const destinationSchema = z.object({
  city: z.string().min(1),
  state: z.string().min(1),
  country: z.string().min(1),
  startDate: z.date(),
  endDate: z.date(),
  notes: z.string().optional(),
});

type DestinationFormData = z.infer<typeof destinationSchema>;

export function useAddDestinationController() {
  const queryClient = useQueryClient();

  const { trip, isDestinationModalOpen, openDestinationModal, closeDestinationModal } =
    useTripDetails();

  const tripId = trip?.id!;
  const params = {
    tripId,
  };

  const [disabledDates] = useState<Matcher[]>([
    { before: new Date(trip?.startDate!), after: new Date(trip?.endDate!) },
  ]);

  const { data, isFetching, isError } = useQuery({
    queryKey: ["destinations", "list", trip?.id!],
    queryFn: () => destinationsService.listDestinations(params),
    enabled: !!tripId,
  });

  const {
    register,
    formState: { errors },
    handleSubmit: hookFormHandleSubmit,
    reset,
    control,
    watch,
  } = useForm<DestinationFormData>({
    resolver: zodResolver(destinationSchema),
  });

  const { mutateAsync, isSuccess: isCreateSuccess } = useMutation({
    mutationFn: async (data: CreateDestinationParams) => {
      return destinationsService.createDestination(data);
    },
  });

  const handleSubmit = hookFormHandleSubmit(async (data) => {
    try {
      if (!tripId) {
        throw new Error("Trip is undefined");
      }

      const destination = await mutateAsync({
        ...data,
        tripId,
        startDate: startOfDay(data.startDate).toISOString(),
        endDate: endOfDay(data.endDate).toISOString(),
      });

      reset();
      queryClient.invalidateQueries({ queryKey: ["destinations", "all", tripId] });
      queryClient.invalidateQueries({ queryKey: ["trip", tripId] });
      toast.success(
        `${destination.city}, ${destination.country} destination created successfully!`,
      );
      closeDestinationModal();
    } catch {
      toast.error("Something went wrong.");
    }
  });

  const selectedCountry = watch("country");
  const selectedState = watch("state");

  const states = useMemo<{ name: string; emoji?: string }[]>(() => {
    if (!selectedCountry) return [];

    const stateSet = new Set<string>();

    for (const item of statesAndCities) {
      if (item.country_name === selectedCountry) {
        stateSet.add(item.state_name);
      }
    }

    return Array.from(stateSet).map((name) => ({ name }));
  }, [selectedCountry]);

  const cities = useMemo<{ name: string; emoji?: string }[]>(() => {
    if (!selectedState) return [];

    const citySet = new Set<string>();

    for (const item of statesAndCities) {
      if (item.state_name === selectedState) {
        citySet.add(item.name);
      }
    }

    return Array.from(citySet).map((name) => ({ name }));
  }, [selectedState]);

  return {
    data,
    isFetching,
    isError,
    control,
    errors,
    isCreateSuccess,
    isDestinationModalOpen,
    disabledDates,
    handleSubmit,
    register,
    openDestinationModal,
    closeDestinationModal,
    countries,
    states,
    cities,
  };
}
