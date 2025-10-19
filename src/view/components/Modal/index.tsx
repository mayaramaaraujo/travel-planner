import { Cross1Icon } from "@radix-ui/react-icons";
import { useEffect, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "../../../app/utils/cn";

interface ModalProps {
  buttonLabel: string;
  open: boolean;
  onClose(): void;
  children: ReactNode;
  title?: string;
}

export function Modal({ open, onClose, children, title }: ModalProps) {
  useEffect(() => {
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-30 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={cn(
          "z-40 bg-background rounded-2xl shadow-xl max-w-lg w-full mx-4 max-h-[90vh] overflow-y-auto relative",
          "animate-in fade-in zoom-in-95 duration-200",
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div className="px-6 py-4 border-b border-secondary">
            <h2 className="text-xl font-semibold text-foreground">{title}</h2>
          </div>
        )}

        <Cross1Icon
          className="absolute right-6 top-6 cursor-pointer text-foreground hover:text-accent transition-all"
          onClick={onClose}
        />
        <div className="p-6">{children}</div>
      </div>
    </div>,
    document.body,
  );
}
