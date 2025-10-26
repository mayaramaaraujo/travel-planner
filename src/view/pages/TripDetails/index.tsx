import { ArrowLeftIcon, PlusIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { formatDateRange } from "../../../app/utils/dates";
import { Button } from "../../components/Button";
import { Spinner } from "../../components/Spinner";
import { AddDestinationForm } from "./components/AddDestinationForm";
import { ListDestinations } from "./components/ListDestinations";
import { useTripDetailsController } from "./useTripDetailsController";

export default function TripDetails() {
  const navigate = useNavigate();
  const { trip, isError, isFetching } = useTripDetailsController();

  const [isModalOpen, setIsModalOpen] = useState(false);

  if (isFetching) {
    return (
      <main className="flex items-center justify-center h-full m-3 md:mx-8 lg:mx-14">
        <Spinner />
      </main>
    );
  }

  if (isError || !trip) {
    return (
      <main className="flex items-center justify-center m-3 md:mx-8 lg:mx-14">
        <div className="flex flex-col gap-4 items-center">
          <h1 className="text-xl font-bold">Something went wrong</h1>
          <p>It was not possible to load trip details :( </p>
        </div>
      </main>
    );
  }

  return (
    <div>
      <header className="flex items-center justify-between bg-secondary-50 p-4 md:px-8 lg:px-14">
        <div className="flex items-center gap-4">
          <div
            onClick={() => navigate(-1)}
            className="p-2 rounded-md cursor-pointer transition-all hover:bg-secondary"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </div>
          <div>
            <h1 className="md:text-xl lg:text-2xl font-bold">{trip.title}</h1>
            <p className="text-sm text-muted-foreground">
              {formatDateRange(trip.startDate, trip.endDate)}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="accent" onClick={() => setIsModalOpen(true)}>
            <PlusIcon className="mr-2" />
            <p>Add destination</p>
          </Button>
        </div>
      </header>

      <main className="flex flex-col m-4 md:mx-8 lg:mx-14">
        <AddDestinationForm
          tripId={trip.id}
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
        <ListDestinations destinations={trip.destinations} />
      </main>
    </div>
  );
}
