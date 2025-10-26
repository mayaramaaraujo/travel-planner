import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endOfDay, startOfDay } from "date-fns";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod";
import { destinationsService } from "../../../../../app/services/destinationsService";
import type { CreateDestinationParams } from "../../../../../app/services/destinationsService/createDestination";

const destinationSchema = z.object({
  city: z.string().min(1),
  country: z.string().min(1),
  startDate: z.date(),
  endDate: z.date(),
  notes: z.string().optional(),
});

type DestinationFormData = z.infer<typeof destinationSchema>;

export function useAddDestinationController(tripId: string) {
  const queryClient = useQueryClient();

  const params = {
    tripId: tripId!,
  };

  const { data, isFetching, isError, isSuccess } = useQuery({
    queryKey: ["destinations", "list", tripId],
    queryFn: () => destinationsService.listDestinations(params),
    enabled: !!tripId,
  });

  const {
    register,
    formState: { errors },
    handleSubmit: hookFormHandleSubmit,
    reset,
    control,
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
      queryClient.invalidateQueries({ queryKey: ["trips", tripId] });
      queryClient.invalidateQueries({ queryKey: ["destinations", "all", tripId] });
      toast.success(
        `${destination.city}, ${destination.country} destination created successfully!`,
      );
    } catch {
      toast.error("Something went wrong.");
    }
  });

  return {
    data,
    isFetching,
    isError,
    isSuccess,
    control,
    errors,
    isCreateSuccess,
    handleSubmit,
    register,
  };
}
