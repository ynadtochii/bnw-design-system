import * as React from "react";
import { cn } from "../../lib/utils";

export interface RadioGroupProps
  extends React.FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend?: React.ReactNode;
}

export function RadioGroup({
  legend,
  className,
  children,
  ...props
}: RadioGroupProps) {
  return (
    <fieldset className={cn("m-0 border-0 p-0", className)} {...props}>
      {legend && (
        <legend className="mb-2 text-[0.8125rem] font-semibold text-[var(--muted)]">
          {legend}
        </legend>
      )}
      <div className="grid gap-0.5">{children}</div>
    </fieldset>
  );
}

export interface RadioGroupItemProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: React.ReactNode;
}

export const RadioGroupItem = React.forwardRef<
  HTMLInputElement,
  RadioGroupItemProps
>(({ className, label, ...props }, ref) => (
  <label className="flex min-h-11 cursor-pointer items-center gap-2.5 text-sm font-normal text-[var(--ink)]">
    <input
      ref={ref}
      type="radio"
      className={cn(
        "relative grid size-[18px] shrink-0 appearance-none place-items-center",
        "cursor-pointer rounded-full border border-[var(--control-line)] bg-[var(--canvas)]",
        "transition-[background-color,border-color] duration-150",
        "hover:border-[var(--ink)]",
        "checked:border-[var(--ink)] checked:bg-[var(--ink)]",
        "checked:after:block checked:after:size-1.5 checked:after:rounded-full checked:after:bg-[var(--canvas)]",
        "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--ink)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
    <span>{label}</span>
  </label>
));
RadioGroupItem.displayName = "RadioGroupItem";
