import {
  CameraIcon,
  ClockIcon,
  HomeIcon,
  PlusIcon,
  QuestionMarkCircledIcon,
  SewingPinIcon,
} from "@radix-ui/react-icons";
import { format } from "date-fns";
import { useDashboard } from "../../../../../app/hooks/useDashboard";
import type { Itinerary } from "../../../../../app/services/itinerariesService/types";
import { cn } from "../../../../../app/utils/cn";
import { formatCurrency } from "../../../../../app/utils/formatCurrency";
import { Button } from "../../../../components/Button";
import { MapPinIcon } from "../../../../components/icons/MapPinIcon";
import PizzaIcon from "../../../../components/icons/PizzaIcon";
import PlaneIcon from "../../../../components/icons/PlaneIcon";
import ShoppingBagIcon from "../../../../components/icons/ShoppingBagIcon";
import { useItineraryCardController } from "./useItineraryCardController";

interface ItineraryCardProps {
  itinerary: Itinerary;
}

export const categoryIcons: Record<string, React.ComponentType<any>> = {
  TRANSPORT: PlaneIcon,
  MEAL: PizzaIcon,
  TOUR: MapPinIcon,
  ACCOMODATION: HomeIcon,
  ACTIVITY: CameraIcon,
  SHOPPING: ShoppingBagIcon,
  OTHER: QuestionMarkCircledIcon,
};

export default function ItineraryCard({ itinerary }: ItineraryCardProps) {
  const { userLocale } = useDashboard();
  const { openExpenseModal, expenses } = useItineraryCardController(itinerary.id);
  const Icon = categoryIcons[itinerary.itineraryCategory.name] || categoryIcons.OTHER;

  return (
    <div
      key={itinerary.id}
      className={cn(
        `border-l-4 rounded-2xl px-4 py-2 mb-3 hover:shadow transition-all duration-300 bg-card`,
      )}
      style={{ borderColor: itinerary.itineraryCategory.color }}
    >
      <div className="flex items-center justify-between">
        <div className="flex gap-2 items-center">
          <span
            className="w-6 h-6 flex items-center justify-center"
            style={{ color: itinerary.itineraryCategory.color }}
          >
            <Icon />
          </span>
          <div className="font-bold">{itinerary.title}</div>
        </div>

        <span
          className={cn(`p-2 rounded-2xl text-xs font-semibold text-card`)}
          style={{ backgroundColor: itinerary.itineraryCategory.color }}
        >
          {itinerary.itineraryCategory.name.toUpperCase()}
        </span>
      </div>
      <div className="p-2 flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <ClockIcon className="w-4 h-4" />
          {format(itinerary.startTime, "HH:mm")} - {format(itinerary.endTime, "HH:mm")}
        </div>

        <div className="flex items-center gap-2">
          <SewingPinIcon className="w-4 h-4" />
          <p>{itinerary.location}</p>
        </div>

        <div className="text-sm">{itinerary.notes}</div>
        <hr className="text-secondary-500 my-2 md:my-3" />

        {expenses.length > 0 && <h3 className="font-bold text-sm">Expenses</h3>}

        {expenses.length > 0 &&
          expenses.map((expense) => {
            return (
              <div key={expense.id} className="flex justify-between text-xs">
                <span>{expense.description}</span>
                <strong>{formatCurrency(userLocale, expense.currency, expense.amount)}</strong>
              </div>
            );
          })}

        <Button variant="ghost" onClick={() => openExpenseModal(itinerary.id)}>
          <PlusIcon className="mr-2" />
          Add Expense
        </Button>
      </div>
    </div>
  );
}
