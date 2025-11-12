import { PlusIcon } from "@radix-ui/react-icons";
import { format, formatDate } from "date-fns";
import type { DestinationResponse } from "../../../../../app/services/destinationsService/types";
import { formatDateTime } from "../../../../../app/utils/dates";
import { Button } from "../../../../components/Button";
import { DateLabel } from "../../../../components/DateLabel";
import { CalendarIcon } from "../../../../components/icons/CalendarIcon";
import { useDestinationDetailsController } from "./useDestinationDetailsController";

interface DestinationDetailsProps {
  destination: DestinationResponse;
}

export default function DestinationDetails({ destination }: DestinationDetailsProps) {
  const { openItineraryModal, days, selectedDate, handleDateSelect, itinerariesByDate } =
    useDestinationDetailsController(destination);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 bg-secondary-100 rounded-2xl p-2 overflow-x-auto">
        {days.map((date, day) => (
          <DateLabel
            key={`${date}-${day}`}
            date={date}
            day={day + 1}
            selected={selectedDate === date}
            onDateSelect={() => handleDateSelect(date)}
          />
        ))}
      </div>

      <div className="border-2 border-dashed border-secondary-300 rounded-xl p-4">
        {!(itinerariesByDate[format(selectedDate, "yyyy-MM-dd")]?.length > 0) && selectedDate && (
          <div className="flex flex-col gap-4 items-center text-secondary-900">
            <CalendarIcon className="h-8 w-8 " />
            <div className="flex flex-col items-center gap-2">
              <div className="font-medium">
                No plans for Day {formatDate(selectedDate, "dd/MM/yyyy")}
              </div>
              <div className="text-sm">{format(selectedDate, "EEEE, MMMM d, yyyy")}</div>
              <Button
                variant="ghost"
                className="border-2 border-secondary-500"
                onClick={() => openItineraryModal(destination.id, selectedDate)}
              >
                <PlusIcon className="mr-2" />
                Add Itinerary
              </Button>
            </div>
          </div>
        )}

        {itinerariesByDate[format(selectedDate, "yyyy-MM-dd")]?.length > 0 && selectedDate && (
          <div>
            {itinerariesByDate[format(selectedDate, "yyyy-MM-dd")].map((itinerary) => (
              <div key={itinerary.id}>
                <p>{formatDateTime(itinerary.startTime, itinerary.endTime)}</p>
                <p>{itinerary.title}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
