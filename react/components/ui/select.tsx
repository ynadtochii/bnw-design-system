import * as React from "react";
import { cn } from "../../lib/utils";

export interface SelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, children, ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          "w-full min-h-11 appearance-none cursor-pointer rounded-[var(--radius)]",
          "border border-[var(--control-line)] bg-[var(--canvas)] pl-[11px] pr-9",
          "text-sm text-[var(--ink)]",
          "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--ink)]",
          "disabled:cursor-not-allowed disabled:bg-[var(--surface)] disabled:border-[var(--line)] disabled:text-[var(--muted)]",
          "[&_option]:bg-[var(--elevated)] [&_option]:text-[var(--ink)]",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <svg
        aria-hidden="true"
        viewBox="0 0 16 16"
        className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 fill-none stroke-current stroke-[1.35] [stroke-linecap:round] [stroke-linejoin:round]"
      >
        <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
      </svg>
    </div>
  ),
);
Select.displayName = "Select";
