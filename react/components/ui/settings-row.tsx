import * as React from "react";
import { cn } from "../../lib/utils";

export function SettingsList({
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

export interface SettingsRowProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  description?: React.ReactNode;
  htmlFor?: string;
  control: React.ReactNode;
  inline?: boolean;
}

export function SettingsRow({
  label,
  description,
  htmlFor,
  control,
  inline = false,
  className,
  ...props
}: SettingsRowProps) {
  return (
    <div
      className={cn(
        "grid items-center gap-x-6 gap-y-3 border-b border-[var(--line)] py-3.5",
        inline
          ? "grid-cols-[minmax(0,1fr)_auto]"
          : "grid-cols-1 sm:grid-cols-[minmax(0,1fr)_minmax(180px,260px)]",
        className,
      )}
      {...props}
    >
      <div>
        {htmlFor ? (
          <label
            htmlFor={htmlFor}
            className="block text-sm font-semibold text-[var(--ink)]"
          >
            {label}
          </label>
        ) : (
          <strong className="block text-sm font-semibold text-[var(--ink)]">
            {label}
          </strong>
        )}
        {description && (
          <p className="mt-0.5 text-[0.8125rem] text-[var(--muted)]">
            {description}
          </p>
        )}
      </div>
      <div>{control}</div>
    </div>
  );
}
