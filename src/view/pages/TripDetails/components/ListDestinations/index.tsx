import { PlusIcon, TrashIcon } from "@radix-ui/react-icons";
import { formatDateRange, formatDuration } from "../../../../../app/utils/dates";
import { Button } from "../../../../components/Button";
import DestinationDetails from "../DestinationDetails";
import { useListDestinationsController } from "./useListDestinationsController";

export function ListDestinations() {
  const { destinations, openDestinationModal, deleteDestination } = useListDestinationsController();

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
              <header className="flex justify-between mb-4">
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

                <div className="flex items-center gap-2">
                  {/* <Button variant="ghost" className="p-2 md:p-4">
                    <PlusIcon className="md:mr-2 h-6 w-6" />
                    <span className="hidden md:block">Add Item</span>
                  </Button> */}
                  <div className="cursor-pointer hover:bg-secondary-100 p-2 rounded-2xl transition-all duration-300">
                    <TrashIcon
                      className="h-6 w-6 text-secondary-900"
                      onClick={() => deleteDestination(destination.id)}
                    />
                  </div>
                </div>
              </header>

              <main>
                <DestinationDetails destination={destination} />
              </main>
            </div>
          );
        })}
    </div>
  );
}
