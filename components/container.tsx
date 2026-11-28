import * as React from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Maximum width preset for page sections. */
  size?: "md" | "lg";
}

const sizeClasses: Record<NonNullable<ContainerProps["size"]>, string> = {
  md: "max-w-4xl",
  lg: "max-w-5xl",
};

/**
 * Centered responsive layout container with consistent horizontal padding.
 */
export function Container({
  size = "lg",
  className,
  children,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-4 sm:px-6 lg:px-8",
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
