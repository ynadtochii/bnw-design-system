"use client";

import * as React from "react";
import { cn } from "../../lib/utils";

const baseFieldClass = [
  "w-full min-h-11 rounded-[var(--radius)] border border-[var(--control-line)]",
  "bg-[var(--canvas)] px-[11px] text-sm text-[var(--ink)] caret-[var(--ink)]",
  "placeholder:text-[var(--muted)]",
  "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[var(--ink)]",
  "aria-[invalid=true]:border-[var(--ink)]",
  "disabled:cursor-not-allowed disabled:bg-[var(--surface)] disabled:border-[var(--line)] disabled:text-[var(--muted)]",
].join(" ");

export const FieldLabel = React.forwardRef<
  HTMLLabelElement,
  React.LabelHTMLAttributes<HTMLLabelElement>
>(({ className, ...props }, ref) => (
  <label
    ref={ref}
    className={cn("mb-1 block text-sm font-semibold text-[var(--ink)]", className)}
    {...props}
  />
));
FieldLabel.displayName = "FieldLabel";

export interface FieldMessageProps
  extends React.HTMLAttributes<HTMLParagraphElement> {
  state?: "error" | "success" | null;
}

export const FieldMessage = React.forwardRef<
  HTMLParagraphElement,
  FieldMessageProps
>(({ className, state, ...props }, ref) => (
  <p
    ref={ref}
    data-state={state ?? undefined}
    className={cn(
      "mt-1.5 text-[0.8125rem] text-[var(--muted)]",
      state && "font-semibold text-[var(--ink)]",
      className,
    )}
    {...props}
  />
));
FieldMessage.displayName = "FieldMessage";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, ...props }, ref) => (
  <input ref={ref} className={cn(baseFieldClass, className)} {...props} />
));
Input.displayName = "Input";

export interface SearchInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type"> {
  onClear?: () => void;
}

export const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  ({ className, value, defaultValue, onChange, onClear, ...props }, ref) => {
    const innerRef = React.useRef<HTMLInputElement>(null);
    const [uncontrolled, setUncontrolled] = React.useState(
      String(defaultValue ?? ""),
    );
    const isControlled = value !== undefined;
    const currentValue = isControlled ? String(value) : uncontrolled;

    React.useImperativeHandle(ref, () => innerRef.current as HTMLInputElement);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) setUncontrolled(e.target.value);
      onChange?.(e);
    };

    const handleClear = () => {
      if (!isControlled) {
        setUncontrolled("");
        if (innerRef.current) innerRef.current.value = "";
      }
      onClear?.();
      innerRef.current?.focus();
    };

    return (
      <div className="relative">
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="pointer-events-none absolute left-[11px] top-1/2 size-4 -translate-y-1/2 fill-none stroke-[var(--muted)] stroke-[1.35] [stroke-linecap:round] [stroke-linejoin:round]"
        >
          <circle cx="7" cy="7" r="4.5" />
          <path d="m10.5 10.5 3 3" />
        </svg>
        <input
          ref={innerRef}
          type="search"
          value={isControlled ? value : uncontrolled}
          onChange={handleChange}
          className={cn(
            baseFieldClass,
            "pl-9 pr-11 [&::-webkit-search-cancel-button]:appearance-none",
            className,
          )}
          {...props}
        />
        {currentValue.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute right-0.5 top-1/2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-[var(--radius)] text-[var(--muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="size-4 fill-none stroke-current stroke-[1.35] [stroke-linecap:round] [stroke-linejoin:round]"
            >
              <path d="m4.5 4.5 7 7m0-7-7 7" />
            </svg>
          </button>
        )}
      </div>
    );
  },
);
SearchInput.displayName = "SearchInput";

export const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.TextareaHTMLAttributes<HTMLTextAreaElement>
>(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      baseFieldClass,
      "min-h-[88px] resize-y py-2.5 leading-normal",
      className,
    )}
    {...props}
  />
));
Textarea.displayName = "Textarea";
