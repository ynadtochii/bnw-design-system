"use client";

import * as React from "react";
import { cn } from "../../lib/utils";

export interface SwitchProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "role" | "onChange"
  > {
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      className,
      checked,
      defaultChecked = false,
      onCheckedChange,
      onClick,
      ...props
    },
    ref,
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultChecked);
    const isControlled = checked !== undefined;
    const isChecked = isControlled ? checked : uncontrolled;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      const next = !isChecked;
      if (!isControlled) setUncontrolled(next);
      onCheckedChange?.(next);
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        role="switch"
        aria-checked={isChecked}
        onClick={handleClick}
        className={cn(
          "relative h-5 w-9 shrink-0 cursor-pointer rounded-full border border-[var(--control-line)] bg-[var(--surface)] p-0",
          "transition-[background-color,border-color] duration-150",
          "before:absolute before:-inset-x-1 before:-inset-y-3 before:content-['']",
          "after:absolute after:left-0.5 after:top-0.5 after:size-3.5 after:rounded-full after:bg-[var(--ink)] after:transition-transform after:duration-150",
          isChecked &&
            "border-[var(--ink)] bg-[var(--ink)] after:translate-x-4 after:bg-[var(--canvas)]",
          "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--ink)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);
Switch.displayName = "Switch";
