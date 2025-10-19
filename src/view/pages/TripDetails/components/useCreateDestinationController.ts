import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { endOfDay, startOfDay } from "date-fns";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useParams } from "react-router-dom";
import z from "zod";
import { destinationsService } from "../../../../app/services/destinationsService";
import type { CreateDestinationParams } from "../../../../app/services/destinationsService/createDestination";

const schema = z.object({
  city: z.string().min(1),
  country: z.string().min(1),
  startDate: z.date(),
  endDate: z.date(),
  notes: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function useAddDestinationController() {
  const { id: tripId } = useParams<{ id: string }>();
  const queryClient = useQueryClient();

  const {
    register,
    formState: { errors },
    handleSubmit: hookFormHandleSubmit,
    reset,
    control,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const { isPending, mutateAsync, isSuccess } = useMutation({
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
      toast.success(
        `${destination.city}, ${destination.country} destination created successfully!`,
      );
    } catch {
      toast.error("Something went wrong.");
    }
  });

  return { register, handleSubmit, isPending, errors, control, isSuccess };
}
