import {
  CalendarIcon,
  CheckCircledIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  GlobeIcon,
  TokensIcon,
} from "@radix-ui/react-icons";
import { differenceInDays } from "date-fns";
import { useNavigate } from "react-router-dom";
import { useDashboard } from "../../../../../app/hooks/useDashboard";
import type { TripResponse } from "../../../../../app/services/tripsService/listTrips";
import { formatCurrency } from "../../../../../app/utils/formatCurrency";
import { Button } from "../../../../components/Button";

interface UpcomingTripCard {
  upcomingTrip: TripResponse;
  daysUntilNextTrip: number;
}

export default function UpcomingTripCard({ upcomingTrip, daysUntilNextTrip }: UpcomingTripCard) {
  const navigate = useNavigate();
  const { userLocale } = useDashboard();

  const totalDestinations = upcomingTrip.destinations?.length || 0;
  const totalBudget = formatCurrency(
    userLocale,
    upcomingTrip.currency,
    upcomingTrip.totalBudget || 0,
  );
  const duration = differenceInDays(upcomingTrip.endDate, upcomingTrip.startDate);

  return (
    <div className="bg-primary-50 rounded-2xl p-3 md:p-6 border border-gray-200 shadow-xs text-foreground">
      <header className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <div className="bg-primary-200 text-primary p-2 rounded-md">
            <ClockIcon className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold text-foreground">{upcomingTrip.title}</h1>
            <p className="text-muted-foreground">Your next adventure</p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div>
            <h2 className="font-bold text-primary text-2xl">{daysUntilNextTrip} days</h2>
            <p>Until your next trip</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2">
            <div className="flex flex-col items-center gap-2 border border-primary-200 rounded-2xl p-2">
              <div className="flex gap-2 items-center">
                <CalendarIcon />
                <h3>Destinations</h3>
              </div>
              <strong>{totalDestinations}</strong>
            </div>

            <div className="flex flex-col items-center gap-2 border border-primary-200 rounded-2xl p-2">
              <div className="flex gap-2 items-center">
                <TokensIcon />
                <h3>Budget</h3>
              </div>
              <strong>{totalBudget}</strong>
            </div>

            <div className="flex flex-col items-center gap-2 border border-primary-200 rounded-2xl p-2">
              <div className="flex gap-2 items-center">
                <GlobeIcon />
                <h3>Duration</h3>
              </div>
              <strong>{duration}</strong>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg max-h-44 flex items-center justify-center">
            <img className="w-full h-full object-contain" src={`https://picsum.photos/300/200`} />
          </div>

          <hr className="text-gray-300 shadow-xs" />

          <div className="flex flex-col gap-2 lg:gap-4">
            <div className="flex gap-2 items-center font-bold">
              <ExclamationTriangleIcon className="h-5 w-5 lg:h-6 lg:w-6 text-warning" />
              <h4 className="text-[18px]">Is there anything else to plan?</h4>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 p-4 rounded-2xl">
              <div className="flex items-center gap-2 ">
                <CheckCircledIcon className="text-success h-5 w-5 lg:h-6 lg:w-6" />
                <div>
                  <h5 className="font-bold">Documentation</h5>
                  <p>Passport, Visas, Insurance...</p>
                </div>
              </div>

              <div className="flex items-center gap-2 ">
                <CheckCircledIcon className="text-success h-5 w-5 lg:h-6 lg:w-6" />
                <div>
                  <h5 className="font-bold">Accomodation</h5>
                  <p>Hotels, Reservations...</p>
                </div>
              </div>

              <div className="flex items-center gap-2 ">
                <ExclamationTriangleIcon className="text-warning h-5 w-5 lg:h-6 lg:w-6" />
                <div>
                  <h5 className="font-bold">Activities</h5>
                  <p>Tours, Tickets, Reservations...</p>
                </div>
              </div>
            </div>

            <Button onClick={() => navigate(`/trips/${upcomingTrip.id}`)}>See trip details</Button>
          </div>
        </div>
      </header>
    </div>
  );
}
