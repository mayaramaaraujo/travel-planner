import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import type { DestinationResponse } from "../../../../../app/services/destinationsService/types";
import { formatDateRange, formatDuration } from "../../../../../app/utils/dates";
import { Button } from "../../../../components/Button";
import { useListDestinationsController } from "./useListDestinationsController";

interface ListDestinationsProps {
  destinations: DestinationResponse[];
}

export function ListDestinations({ destinations }: ListDestinationsProps) {
  const { openDestinationModal, deleteDestination } = useListDestinationsController();

  return (
    <div className="flex flex-col gap-4 text-foreground">
      {!(destinations.length > 0) && (
        <div className="flex flex-col gap-4 items-center justify-center">
          You haven't defined any destination yet.{" "}
          <Button variant="accent" onClick={openDestinationModal}>
            <PlusIcon className="mr-2" />
            Add Destination
          </Button>
        </div>
      )}

      {destinations.length > 0 &&
        destinations.map((destination) => {
          return (
            <div key={destination.id} className="bg-secondary-50 rounded-2xl p-6 shadow-sm">
              <header className="flex justify-between">
                <div>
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
                </div>

                <TrashIcon
                  className="h-6 w-6 cursor-pointer"
                  onClick={() => deleteDestination(destination.id)}
                />
              </header>

              <main></main>
            </div>
          );
        })}
    </div>
  );
}
