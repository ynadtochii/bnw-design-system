import * as React from "react";
import { cn } from "../../lib/utils";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label?: React.ReactNode;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, label, ...props }, ref) => {
    const input = (
      <input
        ref={ref}
        type="checkbox"
        className={cn(
          "peer relative grid size-[18px] shrink-0 appearance-none place-items-center",
          "cursor-pointer rounded-[4px] border border-[var(--control-line)] bg-[var(--canvas)]",
          "transition-[background-color,border-color] duration-150",
          "hover:border-[var(--ink)]",
          "checked:border-[var(--ink)] checked:bg-[var(--ink)]",
          "checked:after:block checked:after:h-[5px] checked:after:w-[9px]",
          "checked:after:-translate-y-px checked:after:-rotate-45",
          "checked:after:border-b-[1.75px] checked:after:border-l-[1.75px] checked:after:border-[var(--canvas)]",
          "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--ink)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );

    if (!label) return input;

    return (
      <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-normal text-[var(--ink)]">
        {input}
        <span>{label}</span>
      </label>
    );
  },
);
Checkbox.displayName = "Checkbox";
