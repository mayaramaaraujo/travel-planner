import { ArrowLeftIcon, PlusIcon } from "@radix-ui/react-icons";
import { differenceInDays, format } from "date-fns";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../components/Button";
import { CalendarIcon } from "../../components/icons/CalendarIcon";
import { MapPinIcon } from "../../components/icons/MapPinIcon";
import { Spinner } from "../../components/Spinner";
import { AddDestinationForm } from "./components/AddDestinationForm";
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

  const dateRange = `${format(trip.startDate, "dd/MM/yyyy")} - ${format(
    trip.endDate,
    "dd/MM/yyyy",
  )}`;

  const duration = differenceInDays(trip.endDate, trip.startDate);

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
            <p className="text-sm text-muted-foreground">{dateRange}</p>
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
        <div className="w-full h-60 rounded-2xl shadow relative">
          <img
            className="w-full h-full object-cover rounded-2xl"
            src={`https://picsum.photos/300/200`}
          />
          <div className="absolute bottom-0 p-4 bg-white/30 backdrop-blur-md rounded-b-2xl w-full border-t border-white/20">
            <h1 className="text-2xl font-bold mb-2">{trip.title}</h1>
            <div className="flex gap-8">
              <div className="flex gap-2 items-center">
                <MapPinIcon className="h-4 w-4" />
                <p>
                  {trip.destinations?.length === 1
                    ? `${trip.destinations?.length} destination`
                    : `${trip.destinations?.length} destinations`}
                </p>
              </div>
              <div className="flex gap-2 items-center">
                <CalendarIcon className="h-4 w-4" />
                <p>{duration === 1 ? `${duration} day` : `${duration} days`}</p>
              </div>
            </div>
          </div>
        </div>

        <AddDestinationForm isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      </main>
    </div>
  );
}
