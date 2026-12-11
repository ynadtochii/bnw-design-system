"use client";

import * as React from "react";
import { cn } from "../../lib/utils";

export interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
  className?: string;
  "aria-labelledby"?: string;
}

export function Dialog({
  open,
  onOpenChange,
  children,
  className,
  "aria-labelledby": ariaLabelledBy,
}: DialogProps) {
  const ref = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) {
      el.showModal();
      el.focus();
    } else if (!open && el.open) {
      el.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
      aria-labelledby={ariaLabelledBy}
      onCancel={(e) => {
        e.preventDefault();
        onOpenChange(false);
      }}
      onClick={(e) => {
        if (e.target === ref.current) onOpenChange(false);
      }}
      className={cn(
        "m-auto w-[min(calc(100%-32px),440px)] rounded-[var(--radius-card)] border border-[var(--control-line)]",
        "bg-[var(--elevated)] p-0 text-[var(--ink)] shadow-[0_20px_48px_rgb(0_0_0/0.32)]",
        "focus:outline-none backdrop:bg-[var(--backdrop)] backdrop:backdrop-blur-[2px]",
        className,
      )}
    >
      {children}
    </dialog>
  );
}

export interface DialogHeaderProps
  extends React.HTMLAttributes<HTMLDivElement> {
  onClose?: () => void;
}

export function DialogHeader({
  className,
  onClose,
  children,
  ...props
}: DialogHeaderProps) {
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 border-b border-[var(--line)] px-5 py-4",
        className,
      )}
      {...props}
    >
      {children}
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[var(--radius)] border border-transparent bg-transparent text-[var(--muted)] transition-colors duration-150 hover:bg-[var(--line)] hover:text-[var(--ink)]"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 fill-none stroke-current stroke-[1.35] [stroke-linecap:round] [stroke-linejoin:round]"
          >
            <path d="m4.5 4.5 7 7m0-7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}

export function DialogTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-base font-semibold text-[var(--ink)]", className)}
      {...props}
    />
  );
}

export function DialogBody({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "px-5 py-[18px] text-sm text-[var(--muted)] [&_strong]:text-[var(--ink)]",
        className,
      )}
      {...props}
    />
  );
}

export function DialogFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex justify-end gap-2 border-t border-[var(--line)] bg-[var(--elevated)] px-5 py-3.5",
        className,
      )}
      {...props}
    />
  );
}
