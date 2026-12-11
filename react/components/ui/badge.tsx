"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

export const badgeVariants = cva(
  [
    "inline-flex items-center gap-[5px] rounded-full border px-2 py-[3px]",
    "text-[0.8125rem] whitespace-nowrap",
    "[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:fill-none [&_svg]:stroke-current [&_svg]:stroke-[1.35] [&_svg]:[stroke-linecap:round] [&_svg]:[stroke-linejoin:round]",
  ].join(" "),
  {
    variants: {
      variant: {
        default: "border-[var(--control-line)] bg-transparent text-[var(--ink)]",
        attention: "border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)]",
        subtle: "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export interface FilterChipProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
}

export const FilterChip = React.forwardRef<HTMLButtonElement, FilterChipProps>(
  (
    {
      className,
      pressed,
      defaultPressed = false,
      onPressedChange,
      onClick,
      ...props
    },
    ref,
  ) => {
    const [uncontrolled, setUncontrolled] = React.useState(defaultPressed);
    const isControlled = pressed !== undefined;
    const isPressed = isControlled ? pressed : uncontrolled;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      const next = !isPressed;
      if (!isControlled) setUncontrolled(next);
      onPressedChange?.(next);
      onClick?.(e);
    };

    return (
      <button
        ref={ref}
        type="button"
        aria-pressed={isPressed}
        onClick={handleClick}
        className={cn(
          "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 text-[0.8125rem]",
          "transition-[background-color,color,border-color] duration-150",
          "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--ink)]",
          isPressed
            ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)]"
            : "border-[var(--control-line)] bg-[var(--canvas)] text-[var(--ink)] hover:bg-[var(--surface)]",
          className,
        )}
        {...props}
      />
    );
  },
);
FilterChip.displayName = "FilterChip";
