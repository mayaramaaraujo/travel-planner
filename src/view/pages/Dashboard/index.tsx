import { PlusIcon } from "@radix-ui/react-icons";
import { useNavigate } from "react-router-dom";
import { DashboardProvider } from "../../../app/contexts/DashboardContext";
import { Button } from "../../components/Button";
import { StatsSummary } from "./components/StatsSummary";
import { TripCard } from "./components/TripCard";
import UpcomingTripCard from "./components/UpcomingTripCard";
import { useDashboardController } from "./useDashboardController";

export function Dashboard() {
  const navigate = useNavigate();
  const { trips, nextTrip, daysUntilNextTrip, dashboardSummary, isFetchingDashboardSummary } =
    useDashboardController();

  return (
    <DashboardProvider>
      <main className="flex flex-col gap-6 flex-1 m-3 md:mx-8 lg:mx-14 ">
        <div className="flex flex-col items-center gap-2 lg:flex-row ">
          <div className="flex-1 flex flex-col gap-1 lg:gap-2">
            <h1 className="font-bold text-2xl lg:text-4xl">Welcome back, Traveler!</h1>
            <p>Ready to plan your next adventure?</p>
          </div>

          <div>
            <Button
              className="h-10 bg-accent hover:bg-accent-600 active:bg-accent-700"
              onClick={() => navigate("/new-trip")}
            >
              <PlusIcon />
              <span className="pl-2">New trip</span>
            </Button>
          </div>
        </div>

        <StatsSummary
          totalTrips={dashboardSummary?.totalTrips || 0}
          totalSpent={dashboardSummary?.totalSpent || 0}
          totalDestinations={dashboardSummary?.totalDestinations || 0}
          totalActivities={dashboardSummary?.totalActivities || 0}
          isLoading={isFetchingDashboardSummary}
        />

        <div className="flex flex-col gap-4 md:gap-6 lg:gap-6">
          <div className="flex justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold mb-2">Upcoming trips</h2>
              <p>
                Your next trip starts in{" "}
                <strong className="text-primary">
                  {daysUntilNextTrip} day{daysUntilNextTrip !== 1 ? "s" : ""}
                </strong>
              </p>
            </div>

            <div>
              <Button
                className="text-secondary-900 bg-transparent hover:bg-secondary-300 transition-all"
                onClick={() => navigate("/trips")}
              >
                View all
              </Button>
            </div>
          </div>

          {nextTrip && (
            <UpcomingTripCard upcomingTrip={nextTrip} daysUntilNextTrip={daysUntilNextTrip} />
          )}

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
            {trips.map(({ id, title, currency, totalBudget, startDate, endDate, destinations }) => {
              return (
                <TripCard
                  key={id}
                  title={title}
                  currency={currency}
                  totalBudget={totalBudget}
                  startDate={startDate}
                  endDate={endDate}
                  totalDestinations={destinations ? destinations.length : 0}
                />
              );
            })}
          </div>
        </div>
      </main>
    </DashboardProvider>
  );
}
