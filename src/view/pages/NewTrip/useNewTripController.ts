import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod";
import { currencyService } from "../../../app/services/currencyService";
import { tripsService } from "../../../app/services/tripsService";
import type { CreateTripParams } from "../../../app/services/tripsService/createTrip";

const today = new Date();
today.setHours(0, 0, 0, 0);

const schema = z
  .object({
    title: z.string(),
    totalBudget: z.number().min(0),
    currency: z.string().length(3),
    startDate: z.date().refine((date) => date >= today, {
      message: "Start date must be today or later",
    }),
    endDate: z.date().refine((date) => date >= today, {
      message: "End date must be today or later",
    }),
    description: z.string().optional(),
  })
  .refine((data) => data.endDate > data.startDate, {
    message: "End date must be later than start date",
    path: ["endDate"],
  });

type FormData = z.infer<typeof schema>;

export function useNewTripController() {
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

  const { isPending, mutateAsync } = useMutation({
    mutationFn: async (data: CreateTripParams) => {
      return tripsService.createTrip(data);
    },
  });

  const handleSubmit = hookFormHandleSubmit(async (data) => {
    try {
      const trip = await mutateAsync({
        ...data,
        startDate: data.startDate.toISOString().split("T")[0],
        endDate: data.endDate.toISOString().split("T")[0],
      });
      reset();
      queryClient.invalidateQueries({ queryKey: ["trips", "list"] });
      toast.success(`${trip.title} trip created successfully!`);
    } catch {
      toast.error("Something went wrong.");
    }
  });

  const { data: currencies } = useQuery({
    queryKey: ["currency", "list"],
    queryFn: () => currencyService.getCurrencySymbols(),
    staleTime: Infinity,
  });

  return { register, isPending, handleSubmit, errors, control, currencies: currencies ?? [] };
}
