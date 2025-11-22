import React from "react";
import { cn } from "../../../app/utils/cn";

interface ProgressBarProps {
  className?: string;
  value: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ value, className }) => {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div className="w-full bg-gray-200 rounded-full h-2 my-2">
      <div
        className={cn("bg-primary h-2 rounded-full", className)}
        style={{ width: `${safeValue}%` }}
      />
    </div>
  );
};

export default ProgressBar;
