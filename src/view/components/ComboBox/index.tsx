import { ChevronDownIcon, CrossCircledIcon } from "@radix-ui/react-icons";
import { forwardRef, useEffect, useRef, useState, type ComponentProps } from "react";
import { cn } from "../../../app/utils/cn";

interface ComboBoxOption {
  name: string;
  emoji?: string;
}

interface ComboBoxProps extends Omit<ComponentProps<"input">, "onChange"> {
  name: string;
  placeholder?: string;
  error?: string;
  leftIcon?: React.ComponentType<{ className?: string }>;
  options: ComboBoxOption[];
  value?: string;
  onChange?: (value: string) => void;
}

export const ComboBox = forwardRef<HTMLInputElement, ComboBoxProps>(
  (
    {
      name,
      placeholder,
      error,
      leftIcon: LeftIcon,
      options,
      value = "",
      onChange,
      className,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState("");
    const containerRef = useRef<HTMLDivElement>(null);

    const filtered = options.filter((opt) => opt.name.toLowerCase().includes(search.toLowerCase()));

    useEffect(() => {
      function handleClickOutside(event: MouseEvent) {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setOpen(false);
        }
      }
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const selectedLabel = options.find((o) => o.name === value)?.name || "";

    return (
      <div className="relative w-full" ref={containerRef}>
        {/* Left Icon */}
        {LeftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-600 z-10">
            <LeftIcon className="w-5 h-5" />
          </div>
        )}

        {/* Input Field */}
        <input
          {...props}
          ref={ref}
          name={name}
          value={open ? search : selectedLabel}
          onChange={(e) => {
            setSearch(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          className={cn(
            "w-full bg-background rounded-lg border border-secondary-500 px-3 h-[52px] pt-4 text-secondary-900 peer placeholder-shown:pt-0 focus:border-secondary-800 focus:border-2 transition-all outline-none cursor-pointer",
            error && "border-destructive focus:border-destructive",
            LeftIcon && "pl-9.5",
            "pr-10",
            !value && "text-secondary-600",
            className,
          )}
          disabled={options.length === 0}
        />

        {/* Floating Label */}
        <label
          htmlFor={name}
          className={cn(
            "absolute text-xs top-2 pointer-events-none text-secondary-800 peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5 transition-all",
            LeftIcon ? "left-10" : "left-[13px]",
          )}
        >
          {placeholder}
        </label>

        {/* Right Icon */}
        <div
          className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-600 cursor-pointer"
          onClick={() => setOpen((prev) => !prev)}
        >
          <ChevronDownIcon className="w-5 h-5" />
        </div>

        {/* Dropdown */}
        {open && (
          <ul className="absolute z-20 mt-1 w-full max-h-60 overflow-auto bg-background border border-secondary-300 rounded-lg shadow-md">
            {filtered.length === 0 && (
              <li className="p-3 text-secondary-600 text-sm">No results</li>
            )}

            {filtered.map((opt) => (
              <li
                key={opt.name}
                onClick={() => {
                  onChange?.(opt.name);
                  setSearch("");
                  setOpen(false);
                }}
                className={cn(
                  "px-3 py-2 text-sm cursor-pointer hover:bg-secondary-100",
                  opt.name === value && "bg-secondary-200",
                )}
              >
                {opt.name} {opt.emoji && `- ${opt.emoji}`}
              </li>
            ))}
          </ul>
        )}

        {/* Error */}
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
