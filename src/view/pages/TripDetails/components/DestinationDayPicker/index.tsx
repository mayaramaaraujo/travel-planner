import { addDays, differenceInDays, format, isSameDay } from "date-fns";
import { useState } from "react";
import { cn } from "../../../../../app/utils/cn";

interface DestinationDayPickerProps {
  destinationId: string;
  startDate: string;
  endDate: string;
  onDateSelect?: (day: string) => void;
}

export default function DestinationDayPicker({
  destinationId,
  startDate,
  endDate,
  onDateSelect,
}: DestinationDayPickerProps) {
  const [selectedDate, setSelectedDate] = useState<string>();
  const startDateObj = new Date(startDate);
  const endDateObj = new Date(endDate);
  const duration = isSameDay(new Date(startDate), new Date(endDate))
    ? 1
    : differenceInDays(endDateObj, startDateObj) + 1;

  const days = Array.from({ length: duration }, (_, index) =>
    format(addDays(startDateObj, index), "MMM d"),
  );

  const handleDateClick = (day: string) => {
    setSelectedDate(day);

    if (onDateSelect) {
      onDateSelect(day);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 bg-secondary-100 rounded-2xl p-2">
        {days.map((day, index) => (
          <div
            key={`${destinationId}-day-${index}`}
            onClick={() => handleDateClick(day)}
            className={cn(
              "flex flex-col gap-1 items-center p-2 bg-secondary-50 rounded-xl text-sm hover:shadow hover:cursor-pointer transition-all",
              selectedDate === day && "shadow",
            )}
          >
            <h5 className="font-bold">Day {index + 1}</h5>
            <p>{day}</p>
          </div>
        ))}
      </div>

      <div className="border-2 border-dashed border-secondary-300 rounded-xl p-2">
        {selectedDate && <div>No plans for {selectedDate}</div>}
      </div>
    </div>
  );
}
