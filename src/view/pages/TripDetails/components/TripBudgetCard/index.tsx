import DolarIcon from "../../../../components/icons/DolarIcon";
import ProgressBar from "../../../../components/ProgressBar";
import { useTripBudgetController } from "./useTripBudgetController";

export default function TripBudgetCard() {
  const {
    destinationsCount,
    totalDays,
    totalItineraries,
    totalBudget,
    budgetRemaining,
    totalSpent,
    budgetUsed,
  } = useTripBudgetController();

  return (
    <div className="bg-secondary-50 rounded-2xl p-4 md:p-6 shadow-sm">
      <header className="flex items-center gap-2 mb-4">
        <DolarIcon className="text-accent" />
        <h2 className="text-foreground font-semibold text-2xl">Trip Budget</h2>
      </header>
      <main className="flex flex-col gap-4 text-muted-foreground">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between">
            <span>Total budget</span>
            <span>{totalBudget}</span>
          </div>
          <div className="flex justify-between">
            <span>Spent</span>
            <span>{totalSpent}</span>
          </div>
          <div className="flex justify-between">
            <span>Remaining</span>
            <span>{budgetRemaining}</span>
          </div>
        </div>

        <hr />

        <div>
          <div className="flex justify-between">
            <p>Budget used</p>
            <span>{budgetUsed}%</span>
          </div>

          <ProgressBar value={Number(budgetUsed)} />
        </div>

        <hr />

        <div>
          <h3 className="font-semibold text-card-foreground mb-2">Quick Stats</h3>
          <div className="flex justify-between">
            <p>Destinations</p>
            <span className="font-semibold">{destinationsCount}</span>
          </div>

          <div className="flex justify-between">
            <p>Total days</p>
            <span className="font-semibold">{totalDays}</span>
          </div>

          <div className="flex justify-between">
            <p>Itinerary items</p>
            <span className="font-semibold">{totalItineraries}</span>
          </div>
        </div>
      </main>
    </div>
  );
}
