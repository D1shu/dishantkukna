"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { Button } from "@/components/button";
import { GitHubIcon } from "@/components/icons";
import { ProjectPreview } from "@/components/project-preview";
import { Tag } from "@/components/tag";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Accessible modal displaying full bullet-point project details, tech stack,
 * and available Live Demo / GitHub links.
 */
export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const closeBtnRef = React.useRef<HTMLButtonElement>(null);

  React.useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const hasLiveDemo = Boolean(project?.liveUrl?.trim());
  const hasRepo = Boolean(project?.repoUrl?.trim());

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-7 dark:shadow-accent-glow"
          >
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface/90 text-muted-foreground backdrop-blur transition-colors hover:border-accent/40 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <ProjectPreview
              title={project.title}
              category={project.category}
              imageUrl={project.imageUrl}
              imageAlt={project.imageAlt}
              sizes="(max-width: 672px) 92vw, 620px"
              className="aspect-[16/9] w-full"
            />

            <div className="mt-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <Tag tone="accent">{project.category}</Tag>
              </div>

              <h3
                id="project-modal-title"
                className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl"
              >
                {project.title}
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {project.summary}
              </p>

              {/* Bullet-point project highlights */}
              <div className="mt-1 flex flex-col gap-2.5">
                <h4 className="font-heading text-sm font-semibold tracking-wide text-foreground uppercase">
                  Key Highlights
                </h4>
                <ul className="flex flex-col gap-2">
                  {project.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2 pt-1">
                {project.tags.map((tag) => (
                  <Tag key={tag} tone="neutral">
                    {tag}
                  </Tag>
                ))}
              </div>

              {/* Action links */}
              {(hasLiveDemo || hasRepo) && (
                <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                  {hasLiveDemo && project.liveUrl && (
                    <Button
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      size="md"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  )}

                  {hasRepo && project.repoUrl && (
                    <Button
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant={hasLiveDemo ? "outline" : "primary"}
                      size="md"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>GitHub</span>
                    </Button>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
