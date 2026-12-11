import * as React from "react";
import { cn } from "../../lib/utils";

export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
}

export function Progress({
  value,
  max = 100,
  className,
  ...props
}: ProgressProps) {
  const clamped = Math.min(max, Math.max(0, value));
  const percent = max > 0 ? (clamped / max) * 100 : 0;

  return (
    <div
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={clamped}
      className={cn(
        "h-1.5 overflow-hidden rounded-full border border-[var(--line)] bg-[var(--surface)]",
        className,
      )}
      {...props}
    >
      <div
        className="h-full bg-[var(--ink)] transition-[width] duration-200"
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}

export function Skeleton({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "animate-pulse rounded-[3px] bg-[var(--line)] motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}

export function SkeletonCard({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "flex items-center justify-between gap-3 rounded-[var(--radius-card)] border border-[var(--line)] bg-[var(--surface)] px-3.5 py-3",
        className,
      )}
      {...props}
    >
      <div className="grid flex-1 gap-1.5">
        <Skeleton className="h-2.5 w-[45%]" />
        <Skeleton className="h-2.5 w-[72%]" />
      </div>
      <Skeleton className="h-[22px] w-14 rounded-full" />
    </div>
  );
}
