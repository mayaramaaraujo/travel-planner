import type { ComponentProps } from "react";
import { cn } from "../../../app/utils/cn";
import { Spinner } from "../Spinner";

interface ButtonProps extends ComponentProps<"button"> {
  isPending?: boolean;
  variant?: "primary" | "accent" | "ghost";
}

export function Button({
  className,
  isPending,
  disabled,
  children,
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "disabled:cursor-not-allowed disabled:bg-secondary-100 disabled:text-secondary-400 transition-all px-6 h-10 rounded-2xl font-medium flex items-center justify-center cursor-pointer w-full whitespace-nowrap",
        variant === "primary" && "bg-primary text-white hover:bg-primary-700 active:bg-primary-900",
        variant === "accent" && "bg-accent text-white hover:bg-accent-700 active:bg-accent-900",
        variant === "ghost" &&
          "bg-transparent text-secondary-900 hover:bg-secondary-200 active:bg-secondary-300",
        className,
      )}
      disabled={disabled || isPending}
    >
      {!isPending && children}
      {isPending && <Spinner className="w-6 h-6" />}
    </button>
  );
}
