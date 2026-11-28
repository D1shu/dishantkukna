"use client";

import * as React from "react";
import Image from "next/image";
import { BarChart3, Globe, Smartphone } from "lucide-react";
import type { ProjectCategory } from "@/data/portfolio";
import { cn } from "@/lib/utils";

interface ProjectPreviewProps {
  title: string;
  category: ProjectCategory;
  imageUrl: string;
  imageAlt: string;
  sizes?: string;
  className?: string;
  imageClassName?: string;
}

const categoryGradients: Record<ProjectCategory, string> = {
  Mobile:
    "from-indigo-500/25 via-emerald-500/15 to-sky-500/20 dark:from-indigo-500/30 dark:via-emerald-500/15 dark:to-sky-500/25",
  Data:
    "from-indigo-500/25 via-violet-500/20 to-cyan-500/20 dark:from-indigo-500/30 dark:via-violet-500/20 dark:to-cyan-500/25",
  Web:
    "from-indigo-500/25 via-amber-500/15 to-rose-500/20 dark:from-indigo-500/30 dark:via-amber-500/15 dark:to-rose-500/20",
};

const categoryIcons: Record<
  ProjectCategory,
  React.ComponentType<{ className?: string }>
> = {
  Mobile: Smartphone,
  Data: BarChart3,
  Web: Globe,
};

/**
 * Renders a project preview image from `/assets/projects/<name>.png` and falls
 * back gracefully to a styled gradient placeholder if the image is not present.
 */
export function ProjectPreview({
  title,
  category,
  imageUrl,
  imageAlt,
  sizes = "(max-width: 768px) calc(100vw - 64px), (max-width: 1024px) 45vw, 310px",
  className,
  imageClassName,
}: ProjectPreviewProps) {
  const [failedSrc, setFailedSrc] = React.useState<string | null>(null);
  const Icon = categoryIcons[category];
  const showImage = Boolean(imageUrl) && failedSrc !== imageUrl;

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-xl border border-border/70 bg-surface-muted",
        className
      )}
    >
      {/* Gradient fallback canvas */}
      <div
        className={cn(
          "absolute inset-0 flex flex-col items-center justify-center gap-3 bg-gradient-to-br p-6 text-center",
          categoryGradients[category]
        )}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)",
            backgroundSize: "18px 18px",
          }}
        />
        <span className="relative inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-border/80 bg-surface/85 text-accent-text shadow-sm backdrop-blur">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </span>
        <span className="relative line-clamp-1 max-w-[85%] font-heading text-xs font-semibold tracking-wide text-foreground/80">
          {title}
        </span>
      </div>

      {/* Real screenshot when available */}
      {showImage && (
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          sizes={sizes}
          onError={() => setFailedSrc(imageUrl)}
          className={cn("relative z-10 object-cover", imageClassName)}
        />
      )}
    </div>
  );
}
