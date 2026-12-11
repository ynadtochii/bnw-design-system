"use client";

import * as React from "react";
import { cn } from "../../lib/utils";

export interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  open: boolean;
  onDismiss?: () => void;
  dismissLabel?: string;
}

export function Toast({
  open,
  onDismiss,
  dismissLabel = "Dismiss",
  children,
  className,
  ...props
}: ToastProps) {
  if (!open) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "fixed bottom-6 right-[var(--gutter)] z-40 flex max-w-[min(calc(100vw-var(--gutter)*2),380px)] items-center gap-3",
        "rounded-[var(--radius-card)] border border-[var(--ink)] bg-[var(--ink)] py-2.5 pl-3.5 pr-3",
        "text-sm text-[var(--canvas)] shadow-[0_12px_30px_rgb(0_0_0/0.24)]",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center rounded-[var(--radius)] border border-current/30 bg-transparent px-2.5 text-[0.8125rem] text-[var(--canvas)] hover:bg-current/15 focus-visible:outline-[var(--canvas)]"
        >
          {dismissLabel}
        </button>
      )}
    </div>
  );
}
