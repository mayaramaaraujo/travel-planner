import { PlusIcon } from "@radix-ui/react-icons";
import { Button } from "../../components/Button";
import { StatsSummary } from "./components/StatsSummary";
import { DashboardProvider } from "../../../app/contexts/DashboardContext";
import { Header } from "./components/Header";

export function Dashboard() {
  return (
    <div className="flex flex-col lg:gap-4 text-secondary-foreground bg-background h-full">
      <Header />

      <DashboardProvider>
        <main className="text-secondary-900 flex flex-col gap-6 flex-1 m-3 lg:mx-14">
          <div className="flex flex-col items-center gap-2 lg:flex-row ">
            <div className="flex-1 flex flex-col gap-1 lg:gap-2">
              <h1 className="font-bold text-2xl lg:text-4xl">Welcome back, Traveler!</h1>
              <p>Ready to plan your next adventure?</p>
            </div>

            <Button className="h-10 bg-accent">
              <PlusIcon />
              <span className="pl-2">New trip</span>
            </Button>
          </div>

          <StatsSummary />
        </main>
      </DashboardProvider>
    </div>
  );
}
