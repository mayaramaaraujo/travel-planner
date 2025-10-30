import { CalendarIcon, CrossCircledIcon } from "@radix-ui/react-icons";
import { format } from "date-fns";
import { forwardRef, useEffect, useRef, useState } from "react";
import { DayPicker, type Matcher } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { cn } from "../../../app/utils/cn";

interface DateInputProps {
  name: string;
  placeholder?: string;
  error?: string;
  value?: Date;
  onChange?: (date: Date | undefined) => void;
  className?: string;
  disabledDates?: Matcher | Matcher[];
}

export const DateInput = forwardRef<HTMLInputElement, DateInputProps>(
  ({ name, placeholder, error, value, onChange, className, disabledDates }, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setIsOpen(false);
        }
      };

      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const displayValue = value ? format(value, "PPP") : "";

    return (
      <div ref={containerRef} className="relative w-full">
        <div className="relative">
          <input
            ref={ref}
            type="text"
            name={name}
            readOnly
            value={displayValue}
            onClick={() => setIsOpen(!isOpen)}
            className={cn(
              "w-full bg-background rounded-lg border border-secondary-500 px-3 h-[52px] pt-4 text-secondary-900 peer placeholder-shown:pt-0 focus:border-secondary-800 focus:border-2 transition-all outline-none cursor-pointer pl-9.5",
              error && "border-destructive focus:border-destructive",
              className,
            )}
            placeholder=""
          />
          <label className="absolute text-xs top-2 pointer-events-none text-secondary-800 peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5 transition-all left-10">
            {placeholder}
          </label>

          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-600">
            <CalendarIcon className="w-5 h-5" />
          </div>
        </div>

        {isOpen && (
          <div className="fixed mt-2 bg-background border border-secondary-500 rounded-lg shadow-lg p-3 z-50">
            <DayPicker
              mode="single"
              selected={value}
              onSelect={(date) => {
                onChange?.(date);
                setIsOpen(false);
              }}
              disabled={disabledDates}
              classNames={{
                root: "text-secondary-900",
                months: "flex flex-col items-center",
                month_caption: "flex justify-center items-center h-10 font-semibold text-accent",
                nav: "flex w-full",
                button_previous: "absolute left-0 ml-2 hover:bg-secondary-200 rounded p-1",
                button_next: "absolute right-0 mr-2 hover:bg-secondary-200 rounded p-1",
                month_grid: "border-collapse",
                weekdays: "flex",
                weekday:
                  "text-secondary-600 text-xs font-medium w-9 h-9 flex items-center justify-center",
                week: "flex w-full",
                day: "w-9 h-9 text-sm",
                day_button: "w-9 h-9 rounded hover:bg-secondary-200 transition-colors",
                selected: "bg-accent rounded text-white hover:bg-accent-600",
                today: "font-bold text-accent",
                disabled: "text-secondary-400 cursor-not-allowed",
                outside: "text-secondary-400",
              }}
            />
          </div>
        )}

        {error && (
          <div className="flex items-center gap-1 mt-1 text-destructive text-xs px-1">
            <CrossCircledIcon />
            <span>{error}</span>
          </div>
        )}
      </div>
    );
  },
);
