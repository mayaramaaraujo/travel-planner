import { forwardRef, type ComponentProps } from "react";
import { CrossCircledIcon } from "@radix-ui/react-icons";
import { cn } from "../../../app/utils/cn";

interface InputProps extends ComponentProps<"input"> {
  name: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ placeholder, name, id, error, className, ...props }: InputProps, ref) => {
    const inputId = id ?? name;

    return (
      <div className="relative">
        <input
          {...props}
          ref={ref}
          name={name}
          id={inputId}
          className={cn(
            "w-full bg-white rounded-lg border border-gray-500 px-3 h-[52px] pt-4 text-gray-800 peer placeholder-shown:pt-0 focus:border-gray-800 focus:border-2 transition-all outline-none",
            error && "border-red-600 focus:border-red-600",
            className,
          )}
          placeholder=""
        />
        <label
          htmlFor={inputId}
          className="absolute text-xs left-[13px] top-2 pointer-events-none text-gray-700 peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5 transition-all"
        >
          {placeholder}
        </label>

        {error && (
          <div className="flex items-center gap-1 mt-1 text-red-600 text-xs px-1">
            <CrossCircledIcon />
            <span>{error}</span>
          </div>
        )}
      </div>
    );
  },
);
