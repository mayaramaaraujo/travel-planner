import { CalendarIcon, GlobeIcon, TokensIcon } from "@radix-ui/react-icons";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import { useDashboard } from "../../../../../app/hooks/useDashboard";
import { formatCurrency } from "../../../../../app/utils/formatCurrency";
import { Badge } from "../../../../components/Badge";

interface TripCardProps {
  trip: {
    id: string;
    title: string;
    currency: string;
    totalBudget: number;
    startDate: string;
    endDate: string;
    totalDestinations: number;
  };
}

export function TripCard({ trip }: TripCardProps) {
  const navigate = useNavigate();
  const { id, title, currency, totalBudget, startDate, endDate, totalDestinations } = trip;
  const dateRange = `${format(new Date(startDate), "dd/MM/yyyy")} - ${format(
    new Date(endDate),
    "dd/MM/yyyy",
  )}`;

  const { userLocale } = useDashboard();

  return (
    <div
      onClick={() => navigate(`/trips/${id}`)}
      className="relative flex flex-col gap-2 bg-secondary-50 shadow-md rounded-2xl hover:shadow-xl hover:cursor-pointer hover:scale-101 hover:shadow-3xl transition-all duration-500 group"
    >
      <span className="absolute right-2 top-2">
        <Badge>Upcoming</Badge>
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
