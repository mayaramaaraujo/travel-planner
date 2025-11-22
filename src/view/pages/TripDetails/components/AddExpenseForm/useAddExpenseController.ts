import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { startOfDay } from "date-fns";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import z from "zod";
import { useTripDetails } from "../../../../../app/hooks/useTripDetails";
import { currencyService } from "../../../../../app/services/currencyService";
import { expensesService } from "../../../../../app/services/expensesService";
import type { CreateExpenseParams } from "../../../../../app/services/expensesService/createExpense";
import { itinerariesService } from "../../../../../app/services/itinerariesService";

const expenseSchema = z.object({
  amount: z.number().min(0),
  currency: z.string().min(3),
  description: z.string().min(1),
});

type ExpenseFormData = z.infer<typeof expenseSchema>;

export function useAddExpenseController() {
  const { isExpenseModalOpen, closeExpenseModal, currentItineraryId, trip } = useTripDetails();
  const queryClient = useQueryClient();

  const { data: itinerary } = useQuery({
    queryKey: ["itinerary", currentItineraryId],
    queryFn: () => itinerariesService.getItinerary({ itineraryId: currentItineraryId! }),
    enabled: !!currentItineraryId,
  });

  const onCloseExpenseModal = () => {
    closeExpenseModal();
    reset();
  };

  const {
    register,
    formState: { errors },
    handleSubmit: hookFormHandleSubmit,
    reset,
    control,
  } = useForm<ExpenseFormData>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      currency: trip.currency,
      amount: 0,
    },
  });

  const { mutateAsync } = useMutation({
    mutationFn: async (data: CreateExpenseParams) => {
      return expensesService.createExpense(data);
    },
  });

  const handleSubmit = hookFormHandleSubmit(async (data) => {
    try {
      if (!currentItineraryId || !itinerary) {
        throw new Error("Itinerary is undefined");
      }

      await mutateAsync({
        ...data,
        itineraryId: currentItineraryId,
        date: startOfDay(itinerary.startTime).toISOString(),
      });

      reset();
      queryClient.invalidateQueries({ queryKey: ["expenses", "all", currentItineraryId] });
      queryClient.invalidateQueries({ queryKey: ["expenses", "byTrip", trip?.id] });
      toast.success(`Expense added successfully!`);
      closeExpenseModal();
    } catch {
      toast.error("Something went wrong.");
    }
  });

  const { data: currencies } = useQuery({
    queryKey: ["currency", "list"],
    queryFn: () => currencyService.getCurrencySymbols(),
    staleTime: Infinity,
  });

  return {
    register,
    errors,
    control,
    handleSubmit,
    isExpenseModalOpen,
    onCloseExpenseModal,
    currencies: currencies ?? [],
    itinerary,
  };
}
