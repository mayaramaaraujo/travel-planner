import { format } from "date-fns";
import { formatCurrency } from "../../../../../app/utils/formatCurrency";
import { CalendarIcon, GlobeIcon, TokensIcon } from "@radix-ui/react-icons";
import { useDashboard } from "../../../../../app/hooks/useDashboard";

interface TripCardProps {
  title: string;
  currency: string;
  totalBudget: number;
  startDate: string;
  endDate: string;
  totalDestinations: number;
}

export function TripCard({
  title,
  currency,
  totalBudget,
  startDate,
  endDate,
  totalDestinations,
}: TripCardProps) {
  const dateRange = `${format(new Date(startDate), "dd/MM/yyyy")} - ${format(
    new Date(endDate),
    "dd/MM/yyyy",
  )}`;

  const { userLocale } = useDashboard();

  return (
    <div className="relative flex flex-col gap-2 max-w-96 bg-secondary-50 shadow-md rounded-2xl hover:shadow-xl hover:cursor-pointer hover:scale-101 hover:shadow-3xl transition-all duration-500 group">
      {/* TO-DO: make it as a custom component with variants (completed, upcoming, cancelled) */}
      <span className="absolute right-4 top-4 bg-primary text-primary-50 font-bold text-xs me-2 px-2.5 py-0.5 rounded-md hover:bg-primary-600 transition-all duration-300">
        Upcoming
      </span>
      <img src={`https://picsum.photos/300/200`} className="rounded-t-2xl" />
      <div className="flex flex-col gap-2 px-6 pb-6 pt-2">
        <h3 className="text-xl mb-1 font-bold text-foreground group-hover:text-primary transition-all duration-500">
          {title}
        </h3>
        <p className="flex items-center gap-2">
          <CalendarIcon />
          <span>{dateRange}</span>
        </p>
        <p className="flex items-center gap-2">
          <GlobeIcon />
          <span>
            {`${totalDestinations} ${totalDestinations > 1 ? "destinations" : "destination"}`}
          </span>
        </p>
        <p className="flex items-center gap-2">
          <TokensIcon />
          <span>{formatCurrency(userLocale, currency, totalBudget)}</span>
        </p>
      </div>
    </div>
  );
}
