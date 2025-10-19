import { RocketIcon } from "@radix-ui/react-icons";
import { cn } from "../../../app/utils/cn";

interface LogoProps {
  className?: string;
  onClick(): void;
}

export function Logo({ className, onClick, ...props }: LogoProps) {
  return (
    <div className="flex items-center gap-2 hover:cursor-pointer" onClick={onClick}>
      <RocketIcon className="h-8 w-8 text-primary" />
      <h1
        className={cn(
          "text-3xl lg:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent p-4",
          className,
        )}
        {...props}
      >
        Travel Planner
      </h1>
    </div>
  );
}
