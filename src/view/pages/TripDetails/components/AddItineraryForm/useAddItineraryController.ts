import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod";
import { useAuth } from "../../../../../app/hooks/useAuth";
import { useTripDetails } from "../../../../../app/hooks/useTripDetails";
import { itinerariesService } from "../../../../../app/services/itinerariesService";
import type { CreateItineraryParams } from "../../../../../app/services/itinerariesService/createItinerary";

const itinerarySchema = z
  .object({
    itineraryCategoryId: z.string(),
    title: z.string().min(1),
    startTime: z.string(),
    endTime: z.string(),
    location: z.string().optional(),
    notes: z.string().optional(),
  })
  .refine(
    (data) => {
      const [startHours, startMinutes] = data.startTime.split(":").map(Number);
      const [endHours, endMinutes] = data.endTime.split(":").map(Number);

      const startTotalMinutes = startHours * 60 + startMinutes;
      const endTotalMinutes = endHours * 60 + endMinutes;

      return endTotalMinutes > startTotalMinutes;
    },
    {
      message: "End time must be after start time",
      path: ["endTime"],
    },
  );

type ItineraryFormData = z.infer<typeof itinerarySchema>;

export function useAddItineraryController() {
  const {
    isItineraryModalOpen,
    openItineraryModal,
    closeItineraryModal,
    currentDestinationDate,
    currentDestinationId,
  } = useTripDetails();
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const {
    register,
    formState: { errors },
    control,
    handleSubmit: handleHookSubmit,
    reset,
  } = useForm<ItineraryFormData>({
    resolver: zodResolver(itinerarySchema),
  });

  const { mutateAsync } = useMutation({
    mutationFn: async (data: CreateItineraryParams) => {
      return itinerariesService.createItinerary(data);
    },
  });

  const handleSubmit = handleHookSubmit(async (data) => {
    const start = new Date(currentDestinationDate!);
    const end = new Date(currentDestinationDate!);

    const [startTimeHours, startTimeMinutes] = data.startTime.split(":").map(Number);
    start.setHours(startTimeHours);
    start.setMinutes(startTimeMinutes);

    const [endTimeHours, endTimeMinutes] = data.endTime.split(":").map(Number);
    end.setHours(endTimeHours);
    end.setMinutes(endTimeMinutes);

    try {
      await mutateAsync({
        ...data,
        destinationId: currentDestinationId!,
        startTime: start.toISOString(),
        endTime: end.toISOString(),
      });

      toast.success("Itinerary created successfully!");
      queryClient.invalidateQueries({ queryKey: ["itineraries"] });
      reset();
      closeItineraryModal();
    } catch {
      toast.error("Failed to create itinerary");
    }
  });

  return {
    categories: user?.itineraryCategories ?? [],
    control,
    errors,
    register,
    isItineraryModalOpen,
    openItineraryModal,
    closeItineraryModal,
    currentDestinationDate,
    handleSubmit,
  };
}
