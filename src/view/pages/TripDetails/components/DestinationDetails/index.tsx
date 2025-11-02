import { PlusIcon } from "@radix-ui/react-icons";
import { format } from "date-fns";
import type { DestinationResponse } from "../../../../../app/services/destinationsService/types";
import { Button } from "../../../../components/Button";
import { DateLabel } from "../../../../components/DateLabel";
import { CalendarIcon } from "../../../../components/icons/CalendarIcon";
import { useDestinationDetailsController } from "./useDestinationDetailsController";

interface DestinationDetailsProps {
  destination: DestinationResponse;
}

export default function DestinationDetails({ destination }: DestinationDetailsProps) {
  const { openItineraryModal, dates, selectedDayNumber, handleDateSelect } =
    useDestinationDetailsController(destination);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 bg-secondary-100 rounded-2xl p-2 overflow-x-auto">
        {dates.map(({ date, day }) => (
          <DateLabel
            key={`${date}-${day}`}
            date={date}
            day={day}
            selected={selectedDayNumber === day}
            onDateSelect={() => handleDateSelect(day)}
          />
        ))}
      </div>

      <div className="border-2 border-dashed border-secondary-300 rounded-xl p-4">
        {selectedDayNumber && (
          <div className="flex flex-col gap-4 items-center text-secondary-900">
            <CalendarIcon className="h-8 w-8 " />
            <div className="flex flex-col items-center gap-2">
              <div className="font-medium">No plans for Day {selectedDayNumber}</div>
              <div className="text-sm">
                {format(dates[selectedDayNumber - 1].date, "EEEE, MMMM d, yyyy")}
              </div>
              <Button
                variant="ghost"
                className="border-2 border-secondary-500"
                onClick={() =>
                  openItineraryModal(destination.id, dates[selectedDayNumber - 1].date)
                }
              >
                <PlusIcon className="mr-2" />
                Add Itinerary
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
