import { useQuery } from "@tanstack/react-query";
import { useTripDetails } from "../../../../../app/hooks/useTripDetails";
import { expensesService } from "../../../../../app/services/expensesService";

export function useItineraryCardController(itineraryId: string) {
  const { openExpenseModal } = useTripDetails();

  const { data: expenses } = useQuery({
    queryKey: ["expenses", "all", itineraryId],
    queryFn: () => expensesService.listExpenses({ itineraryId }),
    enabled: !!itineraryId,
  });

  return { openExpenseModal, expenses: expenses ?? [] };
}
