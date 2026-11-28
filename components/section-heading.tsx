import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  headingId?: string;
}

/**
 * Consistent section title block using the Space Grotesk heading font.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  headingId,
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2",
        align === "center" && "items-center text-center",
        className
      )}
      {...props}
    >
      {eyebrow && (
        <span className="text-xs font-semibold tracking-widest text-accent-text uppercase">
          {eyebrow}
        </span>
      )}
      <h2
        id={headingId}
        className="font-heading text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
