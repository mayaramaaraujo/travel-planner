import { format } from "date-fns";
import { cn } from "../../../app/utils/cn";

interface DateLabelProps {
  selected: boolean;
  date: Date;
  day: number;
  onDateSelect(): void;
}

export function DateLabel({ selected, date, day, onDateSelect, ...props }: DateLabelProps) {
  return (
    <div
      {...props}
      onClick={onDateSelect}
      className={cn(
        "flex flex-col gap-1 items-center p-2 border-2 border-secondary-50 bg-secondary-50 rounded-xl text-sm hover:shadow hover:cursor-pointer transition-all min-w-20",
        selected && "shadow border-2 border-secondary-300",
      )}
    >
      <h5 className="font-bold">Day {day}</h5>
      <p>{format(date, "MMM d")}</p>
    </div>
  );
}
