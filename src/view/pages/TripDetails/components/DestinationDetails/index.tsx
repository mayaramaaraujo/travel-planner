import { PlusIcon } from "@radix-ui/react-icons";
import { format, isSameDay } from "date-fns";
import type { DestinationResponse } from "../../../../../app/services/destinationsService/types";
import { Button } from "../../../../components/Button";
import { DateLabel } from "../../../../components/DateLabel";
import { CalendarIcon } from "../../../../components/icons/CalendarIcon";
import ItineraryCard from "../ItineraryCard";
import { useDestinationDetailsController } from "./useDestinationDetailsController";

interface DestinationDetailsProps {
  destination: DestinationResponse;
}

export default function DestinationDetails({ destination }: DestinationDetailsProps) {
  const { openItineraryModal, days, selectedDate, handleDateSelect, itinerariesByDate } =
    useDestinationDetailsController(destination);

  const selectedDateFormatted = format(selectedDate, "yyyy-MM-dd");
  const selectedDayNumber =
    days.findIndex((day) => format(day, "yyyy-MM-dd") === selectedDateFormatted) + 1;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 bg-secondary-100 rounded-2xl p-2 overflow-x-auto">
        {days.map((date, day) => {
          return (
            <DateLabel
              key={`${date}-${day}`}
              date={date}
              day={day + 1}
              selected={isSameDay(selectedDate, date)}
              onDateSelect={() => handleDateSelect(date)}
            />
          );
        })}
      </div>

      {!(itinerariesByDate[selectedDateFormatted]?.length > 0) && selectedDate && (
        <div className="border-2 border-dashed border-secondary-300 rounded-xl p-4">
          <div className="flex flex-col gap-4 items-center text-secondary-900">
            <CalendarIcon className="h-8 w-8 " />
            <div className="flex flex-col items-center gap-2">
              <div className="font-medium">No plans for Day {selectedDayNumber}</div>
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
        </div>
      )}

      {itinerariesByDate[selectedDateFormatted]?.length > 0 && selectedDate && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <div className="text-sm text-muted-foreground">
              {format(selectedDate, "EEEE, MMMM d, yyyy")}
            </div>
            <Button
              variant="ghost"
              className="border-2 border-secondary-500 w-auto flex items-center justify-center"
              onClick={() => openItineraryModal(destination.id, selectedDate)}
            >
              <PlusIcon className="md:mr-2" />
              <span className="hidden md:block">Add Itinerary</span>
            </Button>
          </div>

          {itinerariesByDate[selectedDateFormatted].map((itinerary) => (
            <ItineraryCard itinerary={itinerary} key={itinerary.id} />
          ))}
        </div>
      )}
    </div>
  );
}
