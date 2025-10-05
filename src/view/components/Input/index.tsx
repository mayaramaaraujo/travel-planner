import { forwardRef, type ComponentProps } from "react";
import { CrossCircledIcon } from "@radix-ui/react-icons";
import { cn } from "../../../app/utils/cn";

interface InputProps extends ComponentProps<"input"> {
  name: string;
  error?: string;
  leftIcon?: React.ComponentType<{ className?: string }>;
  rightIcon?: React.ComponentType<{ className?: string }>;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      placeholder,
      name,
      id,
      error,
      className,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      ...props
    }: InputProps,
    ref,
  ) => {
    const inputId = id ?? name;

    return (
      <div className="relative w-full">
        {LeftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary-600">
            <LeftIcon className="w-5 h-5" />
          </div>
        )}
        <input
          {...props}
          ref={ref}
          name={name}
          id={inputId}
          className={cn(
            "w-full bg-background rounded-lg border border-secondary-500 px-3 h-[52px] pt-4 text-secondary-900 peer placeholder-shown:pt-0 focus:border-secondary-800 focus:border-2 transition-all outline-none",
            error && "border-destructive focus:border-destructive",
            LeftIcon && "pl-9.5",
            RightIcon && "pr-10",
            className,
          )}
          placeholder=""
        />
        <label
          htmlFor={inputId}
          className={cn(
            "absolute text-xs top-2 pointer-events-none text-secondary-800 peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5 transition-all",
            LeftIcon ? "left-10" : "left-[13px]",
          )}
        >
          {placeholder}
        </label>

        {RightIcon && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-600">
            <RightIcon className="w-5 h-5" />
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
