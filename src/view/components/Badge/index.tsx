import { cn } from "../../../app/utils/cn";

interface BadgeProps {
  variant?: "primary" | "secondary" | "default";
  children: React.ReactNode;
}

export function Badge({ variant = "default", children, ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        " font-bold text-xs me-2 px-2.5 py-0.5 rounded-md transition-all duration-300",
        variant === "default" && "bg-primary text-primary-50 hover:bg-primary-600",
        variant === "primary" && "bg-accent text-accent-50 hover:bg-accent-600",
        variant === "secondary" && "bg-purple text-purple-50 hover:bg-purple-600",
      )}
    >
      {children}
    </span>
  );
}
