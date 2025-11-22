import { useQueries, useQuery } from "@tanstack/react-query";

import { differenceInDays } from "date-fns";
import { useDashboard } from "../../../../../app/hooks/useDashboard";
import { useTripDetails } from "../../../../../app/hooks/useTripDetails";
import { currencyService } from "../../../../../app/services/currencyService";
import { expensesService } from "../../../../../app/services/expensesService";
import { itinerariesService } from "../../../../../app/services/itinerariesService";
import { formatCurrency } from "../../../../../app/utils/formatCurrency";

export function useTripBudgetController() {
  const { trip } = useTripDetails();
  const { userLocale } = useDashboard();

  const {
    data: itineraries,
    isError,
    isSuccess,
  } = useQuery({
    queryKey: ["itineraries", "byTrip", trip?.id],
    queryFn: () => itinerariesService.listItinerariesByTrip({ tripId: trip.id }),
    enabled: !!trip.id,
  });

  const {
    data: expenses,
    isError: isExpensesError,
    isSuccess: isExpensesSuccess,
  } = useQuery({
    queryKey: ["expenses", "byTrip", trip?.id],
    queryFn: () => expensesService.listExpensesByTrip({ tripId: trip.id }),
    enabled: !!trip.id,
  });

  const uniqueCurrencies =
    isExpensesSuccess && !isExpensesError
      ? [...new Set(expenses.map((exp) => exp.currency).filter((curr) => curr !== trip.currency))]
      : [];

  const results = useQueries({
    queries: uniqueCurrencies.map((currency) => ({
      queryKey: ["currency", "rates", currency, trip.currency],
      queryFn: () => currencyService.getCurrencyRates(trip.currency, currency),
      enabled: !!trip.id && uniqueCurrencies.length > 0,
    })),
  });

  const calculateSpent = (): number => {
    if (!expenses || expenses.length === 0) {
      return 0;
    }

    const spent = expenses.reduce((acc, expense) => {
      if (trip.currency === expense.currency) {
        return acc + Number(expense.amount);
      }

      const queryResult = results.find((query) => query.data?.rates[expense.currency]);
      const rate = queryResult?.data?.rates[expense.currency] ?? 1;
      const convertedAmount = Number(expense.amount) / rate;

      return acc + convertedAmount;
    }, 0);

    return spent;
  };

  const destinationsCount = trip.destinations.length;
  const totalDays = differenceInDays(trip.endDate, trip.startDate);
  const totalItineraries = !isError && isSuccess ? itineraries.length : 0;
  const totalBudgetFormatted = formatCurrency(userLocale, trip.currency, trip.totalBudget);
  const totalSpent = calculateSpent();
  const totalSpentFormatted = formatCurrency(userLocale, trip.currency, totalSpent);
  const budgetRemaining = trip.totalBudget - totalSpent;
  const budgetRemainingFormatted = formatCurrency(userLocale, trip.currency, budgetRemaining);
  const budgetUsed = ((totalSpent / trip.totalBudget) * 100).toFixed(2);

  return {
    destinationsCount,
    totalDays,
    totalItineraries,
    totalBudget: totalBudgetFormatted,
    totalSpent: totalSpentFormatted,
    budgetRemaining: budgetRemainingFormatted,
    budgetUsed,
  };
}
