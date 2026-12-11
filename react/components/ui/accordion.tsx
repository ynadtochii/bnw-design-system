import * as React from "react";
import { cn } from "../../lib/utils";

export function Accordion({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("border-t border-[var(--line)]", className)}
      {...props}
    />
  );
}

export interface AccordionItemProps
  extends Omit<React.DetailsHTMLAttributes<HTMLDetailsElement>, "title"> {
  title: React.ReactNode;
}

export function AccordionItem({
  title,
  children,
  className,
  ...props
}: AccordionItemProps) {
  return (
    <details
      className={cn("group border-b border-[var(--line)]", className)}
      {...props}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 py-2.5 text-sm font-semibold text-[var(--ink)] transition-colors duration-150 hover:text-[var(--muted)] [&::-webkit-details-marker]:hidden">
        <span>{title}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className="size-4 shrink-0 fill-none stroke-current stroke-[1.35] transition-transform duration-150 [stroke-linecap:round] [stroke-linejoin:round] group-open:rotate-180"
        >
          <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
        </svg>
      </summary>
      <div className="pb-3.5 text-sm text-[var(--muted)]">{children}</div>
    </details>
  );
}
