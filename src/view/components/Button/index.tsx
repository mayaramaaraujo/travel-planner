import type { ComponentProps } from "react";
import { cn } from "../../../app/utils/cn";

interface ButtonProps extends ComponentProps<"button"> {}

export function Button({ className, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className={cn(
        "bg-teal-800 hover:bg-teal-700 active:bg-teal-900 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 transition-all px-6 h-12 rounded-2xl text-white font-medium",
        className,
      )}
    />
  );
}
