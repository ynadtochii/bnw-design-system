import * as React from "react";
import { cn } from "../../lib/utils";

export function SurfaceCard({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-2 rounded-[var(--radius-card)] border border-[var(--line)] bg-[var(--surface)] p-3.5",
        className,
      )}
      {...props}
    />
  );
}
