import { PlusIcon } from "@radix-ui/react-icons";
import { Button } from "../../components/Button";
import { StatsSummary } from "./components/StatsSummary";
import { DashboardProvider } from "../../../app/contexts/DashboardContext";
import { useDashboardController } from "./useDashboardController";

export function Dashboard() {
  const { navigateToNewTrip, trips } = useDashboardController();

  return (
    <DashboardProvider>
      <main className="text-secondary-900 flex flex-col gap-6 flex-1">
        <div className="flex flex-col items-center gap-2 lg:flex-row ">
          <div className="flex-1 flex flex-col gap-1 lg:gap-2">
            <h1 className="font-bold text-2xl lg:text-4xl">Welcome back, Traveler!</h1>
            <p>Ready to plan your next adventure?</p>
          </div>

          <div>
            <Button
              className="h-10 bg-accent hover:bg-accent-600 active:bg-accent-700"
              onClick={navigateToNewTrip}
            >
              <PlusIcon />
              <span className="pl-2">New trip</span>
            </Button>
          </div>
        </div>

        <StatsSummary
          totalTrips={trips ? trips.length : 0}
          totalBudget={0}
          totalDestinations={0}
          totalExperiences={0}
        />
      </main>
    </DashboardProvider>
  );
}
