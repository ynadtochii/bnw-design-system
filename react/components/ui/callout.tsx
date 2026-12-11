import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const calloutVariants = cva(
  "grid grid-cols-[auto_1fr] gap-2.5 rounded-[var(--radius-card)] border px-3.5 py-3 text-sm",
  {
    variants: {
      variant: {
        note: "border-[var(--line)] bg-[var(--surface)]",
        warning: "border-[var(--line)] bg-[var(--surface)]",
        error: "border-[var(--ink)] bg-[var(--canvas)]",
      },
    },
    defaultVariants: {
      variant: "note",
    },
  },
);

function CalloutIcon({ variant }: { variant: "note" | "warning" | "error" }) {
  const cls =
    "mt-[3px] size-4 shrink-0 fill-none stroke-current stroke-[1.35] [stroke-linecap:round] [stroke-linejoin:round]";
  if (variant === "warning") {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16" className={cls}>
        <path d="M8 2.5 14 13H2L8 2.5Zm0 4v2.5m0 1.75v.25" />
      </svg>
    );
  }
  if (variant === "error") {
    return (
      <svg aria-hidden="true" viewBox="0 0 16 16" className={cls}>
        <circle cx="8" cy="8" r="5.5" />
        <path d="m5.75 5.75 4.5 4.5m0-4.5-4.5 4.5" />
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 16 16" className={cls}>
      <circle cx="8" cy="8" r="5.5" />
      <path d="M8 7.5v3m0-5v.25" />
    </svg>
  );
}

export interface CalloutProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof calloutVariants> {
  title: React.ReactNode;
}

export function Callout({
  variant = "note",
  title,
  children,
  className,
  ...props
}: CalloutProps) {
  const resolved = variant ?? "note";
  return (
    <div
      role={resolved === "error" ? "alert" : undefined}
      className={cn(calloutVariants({ variant: resolved }), className)}
      {...props}
    >
      <CalloutIcon variant={resolved} />
      <div>
        <strong className="block text-sm font-semibold text-[var(--ink)]">
          {title}
        </strong>
        {children && (
          <div className="mt-0.5 text-[0.8125rem] text-[var(--muted)]">
            {children}
          </div>
        )}
      </div>
    </div>
  );
}
