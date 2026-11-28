import * as React from "react";
import { cn } from "@/lib/utils";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Adds subtle hover elevation and accent border highlight. */
  interactive?: boolean;
}

/**
 * Surface card with `rounded-2xl` corners, subtle border, and soft shadow.
 */
export function Card({
  interactive = false,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface p-6 shadow-card transition-all duration-300",
        interactive &&
          "hover:-translate-y-0.5 hover:border-accent/40 dark:hover:shadow-accent-glow",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
