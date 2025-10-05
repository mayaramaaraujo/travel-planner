import { RocketIcon, GlobeIcon, TokensIcon, StarIcon } from "@radix-ui/react-icons";
import { formatCurrency } from "../../../../../app/utils/formatCurrency";

export function StatsSummary() {
  return (
    <div className="grid grid-cols-2 gap-2 text-sm lg:text-base lg:grid-cols-4">
      <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary-50 shadow-sm lg:p-5">
        <div className="bg-primary-100 text-primary p-2 rounded-md">
          <RocketIcon className="h-5 w-5" />
        </div>
        <div>
          <h1>Total trips</h1>
          <p className="font-bold">10</p>
        </div>
      </div>

      <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary-50 shadow-sm lg:p-5">
        <div className="bg-accent-100 text-accent p-2 rounded-md">
          <GlobeIcon className="h-5 w-5" />
        </div>
        <div>
          <h1>Destinations</h1>
          <p className="font-bold">10</p>
        </div>
      </div>

      <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary-50 shadow-sm lg:p-5">
        <div className="bg-purple-100 text-purple p-2 rounded-md">
          <TokensIcon className="h-5 w-5" />
        </div>
        <div>
          <h1>Total budget</h1>
          <p className="font-bold">{formatCurrency("pt-br", "BRL", 10)}</p>
        </div>
      </div>

      <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary-50 shadow-sm lg:p-5">
        <div className="bg-destructive-100 text-destructive p-2 rounded-md">
          <StarIcon className="h-5 w-5" />
        </div>
        <div>
          <h1>Experiences</h1>
          <p className="font-bold">10</p>
        </div>
      </div>
    </div>
  );
}
