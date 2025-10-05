import type { ComponentProps } from "react";
import { cn } from "../../../app/utils/cn";
import { Spinner } from "../Spinner";

interface ButtonProps extends ComponentProps<"button"> {
  isPending?: boolean;
  variant?: "primary" | "accent";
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
        "disabled:cursor-not-allowed disabled:bg-secondary-100 disabled:text-secondary-400 transition-all px-6 h-12 rounded-2xl text-white font-medium flex items-center justify-center cursor-pointer w-full",
        variant === "primary" && "bg-primary hover:bg-primary-700 active:bg-primary-900",
        variant === "accent" && "bg-accent hover:bg-accent-700 active:bg-accent-900",
        className,
      )}
      disabled={disabled || isPending}
    >
      {!isPending && children}
      {isPending && <Spinner className="w-6 h-6" />}
    </button>
  );
}
