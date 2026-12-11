import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

export const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-1.5 rounded-[var(--radius)]",
    "border text-sm font-medium cursor-pointer select-none whitespace-nowrap",
    "transition-[background-color,border-color,color] duration-150",
    "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--ink)]",
    "disabled:cursor-not-allowed disabled:bg-[var(--surface)] disabled:border-[var(--line)] disabled:text-[var(--muted)]",
    "[&_svg]:size-4 [&_svg]:shrink-0",
  ].join(" "),
  {
    variants: {
      variant: {
        primary:
          "bg-[var(--ink)] text-[var(--canvas)] border-transparent hover:enabled:bg-[var(--ink-hover)]",
        outline:
          "bg-[var(--canvas)] text-[var(--ink)] border-[var(--control-line)] hover:enabled:bg-[var(--surface)]",
        ghost:
          "bg-transparent text-[var(--ink)] border-transparent underline underline-offset-[3px] hover:enabled:bg-[var(--surface)]",
      },
      size: {
        default: "min-h-11 px-3",
        sm: "min-h-9 px-2.5 text-[0.8125rem]",
        icon: "size-11 p-0",
        "icon-sm": "size-9 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";
