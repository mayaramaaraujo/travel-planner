import type { DestinationResponse } from "../../../../../app/services/destinationsService/types";
import { formatDateRange, formatDuration } from "../../../../../app/utils/dates";
import DestinationDayPicker from "../DestinationDayPicker";

interface ListDestinationsProps {
  destinations: DestinationResponse[];
}

export function ListDestinations({ destinations }: ListDestinationsProps) {
  return (
    <div className="flex flex-col gap-4 text-foreground">
      {destinations.length &&
        destinations.map((destination) => {
          return (
            <div key={destination.id} className="bg-secondary-50 rounded-2xl p-6 shadow-sm">
              <header>
                <h2 className="text-lg font-bold">
                  {destination.city}, {destination.country}{" "}
                  <span className="text-muted-foreground text-sm font-normal">
                    {" "}
                    - {formatDuration(destination.startDate, destination.endDate)}
                  </span>
                </h2>
                <p className="text-muted-foreground text-sm font-normal">
                  {formatDateRange(destination.startDate, destination.endDate)}
                </p>
              </header>

              <main>
                <DestinationDayPicker
                  destinationId={destination.id}
                  startDate={destination.startDate}
                  endDate={destination.endDate}
                  onDateSelect={() => {}}
                />
              </main>
            </div>
          );
        })}
    </div>
  );
}
