import * as React from "react";
import { cn } from "@/lib/utils";

type TagTone = "neutral" | "accent" | "success";

interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: TagTone;
}

const toneClasses: Record<TagTone, string> = {
  neutral: "border-border bg-surface-muted text-muted-foreground",
  accent: "border-accent/25 bg-accent-soft text-accent-text",
  success:
    "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300",
};

/**
 * Compact pill badge for tech stack items, categories, and status indicators.
 */
export function Tag({
  tone = "neutral",
  className,
  children,
  ...props
}: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300",
        toneClasses[tone],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
