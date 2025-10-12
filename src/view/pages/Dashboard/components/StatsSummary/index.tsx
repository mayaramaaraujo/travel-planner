import { RocketIcon, GlobeIcon, TokensIcon, StarIcon } from "@radix-ui/react-icons";
import { formatCurrency } from "../../../../../app/utils/formatCurrency";
import { cn } from "../../../../../app/utils/cn";

interface StatsSummaryProps {
  userLocale: string;
  totalTrips: number;
  totalSpent: number;
  totalDestinations: number;
  totalActivities: number;
  isLoading?: boolean;
}

export function StatsSummary({
  userLocale,
  totalTrips,
  totalSpent,
  totalDestinations,
  totalActivities,
  isLoading = false,
}: StatsSummaryProps) {
  return (
    <div className="grid grid-cols-2 gap-2 text-sm lg:text-base lg:grid-cols-4">
      <div
        className={cn(
          "flex items-center gap-2 p-2.5 rounded-xl bg-secondary-50 shadow-sm lg:p-5",
          isLoading && "animate-pulse",
        )}
      >
        <div className="bg-primary-100 text-primary p-2 rounded-md">
          <RocketIcon className="h-5 w-5" />
        </div>
        <div>
          <h1>Total trips</h1>
          <p className={`font-bold`}>{totalTrips}</p>
        </div>
      </div>

      <div
        className={cn(
          "flex items-center gap-2 p-2.5 rounded-xl bg-secondary-50 shadow-sm lg:p-5",
          isLoading && "animate-pulse",
        )}
      >
        <div className="bg-accent-100 text-accent p-2 rounded-md">
          <GlobeIcon className="h-5 w-5" />
        </div>
        <div>
          <h1>Destinations</h1>
          <p className={`font-bold ${isLoading ? "animate-pulse" : ""}`}>{totalDestinations}</p>
        </div>
      </div>

      <div
        className={cn(
          "flex items-center gap-2 p-2.5 rounded-xl bg-secondary-50 shadow-sm lg:p-5",
          isLoading && "animate-pulse",
        )}
      >
        <div className="bg-purple-100 text-purple p-2 rounded-md">
          <TokensIcon className="h-5 w-5" />
        </div>
        <div>
          <h1>Total spent</h1>
          {/* to do: must show the sum of all values converted to the prefered user currency (still not implemented)  */}
          <p className={`font-bold ${isLoading ? "animate-pulse" : ""}`}>
            {formatCurrency(userLocale, "BRL", totalSpent)}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "flex items-center gap-2 p-2.5 rounded-xl bg-secondary-50 shadow-sm lg:p-5",
          isLoading && "animate-pulse",
        )}
      >
        <div className="bg-destructive-100 text-destructive p-2 rounded-md">
          <StarIcon className="h-5 w-5" />
        </div>
        <div>
          <h1>Experiences</h1>
          <p className={`font-bold ${isLoading ? "animate-pulse" : ""}`}>{totalActivities}</p>
        </div>
      </div>
    </div>
  );
}
