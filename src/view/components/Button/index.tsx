import type { ComponentProps } from "react";
import { cn } from "../../../app/utils/cn";
import { Spinner } from "../Spinner";

interface ButtonProps extends ComponentProps<"button"> {
  isPending?: boolean;
}

export function Button({ className, isPending, disabled, children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "bg-teal-800 hover:bg-teal-700 active:bg-teal-900 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 transition-all px-6 h-12 rounded-2xl text-white font-medium flex items-center justify-center cursor-pointer",
        className,
      )}
      disabled={disabled || isPending}
    >
      {!isPending && children}
      {isPending && <Spinner className="w-6 h-6" />}
    </button>
  );
}
