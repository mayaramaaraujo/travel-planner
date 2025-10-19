import { CrossCircledIcon } from "@radix-ui/react-icons";
import { forwardRef, type ComponentProps } from "react";
import { cn } from "../../../app/utils/cn";

interface TextAreaProps extends ComponentProps<"textarea"> {
  name: string;
  error?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ placeholder, name, id, error, className, ...props }: TextAreaProps, ref) => {
    const inputId = id ?? name;

    return (
      <div className="relative w-full">
        <textarea
          {...props}
          ref={ref}
          name={name}
          id={inputId}
          className={cn(
            "w-full bg-background rounded-lg border border-secondary-500 px-3 min-h-[120px] pt-6 pb-3 text-secondary-900 peer placeholder-shown:pt-3 focus:border-secondary-800 focus:border-2 transition-all outline-none resize-y",
            error && "border-destructive focus:border-destructive",
            className,
          )}
          placeholder=""
        />
        <label
          htmlFor={inputId}
          className="absolute text-xs left-[13px] top-2 pointer-events-none text-secondary-800 peer-placeholder-shown:text-base peer-placeholder-shown:top-3.5 transition-all"
        >
          {placeholder}
        </label>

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
