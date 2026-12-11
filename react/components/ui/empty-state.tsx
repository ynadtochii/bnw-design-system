import * as React from "react";
import { cn } from "../../lib/utils";

export interface EmptyStateProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  icon?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "grid justify-items-center gap-2 rounded-[var(--radius-card)] border border-dashed border-[var(--control-line)] px-5 py-7 text-center",
        className,
      )}
      {...props}
    >
      {icon ?? (
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 fill-none stroke-current stroke-[1.35] [stroke-linecap:round] [stroke-linejoin:round]"
        >
          <rect x="2.5" y="3.5" width="11" height="9" rx="1.5" />
          <path d="M2.5 6.5h11" />
        </svg>
      )}
      <strong className="text-sm font-semibold text-[var(--ink)]">
        {title}
      </strong>
      {description && (
        <p className="max-w-[34ch] text-sm text-[var(--muted)]">
          {description}
        </p>
      )}
      {action && <div className="mt-1.5">{action}</div>}
    </div>
  );
}
