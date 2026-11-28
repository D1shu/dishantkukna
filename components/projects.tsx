"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import type { ProjectCategory, ProjectItem } from "@/data/portfolio";
import { Button } from "@/components/button";
import { GitHubIcon } from "@/components/icons";
import { Container } from "@/components/container";
import { ProjectModal } from "@/components/project-modal";
import { ProjectPreview } from "@/components/project-preview";
import { SectionHeading } from "@/components/section-heading";
import { Tag } from "@/components/tag";
import { EASE_OUT_EXPO, fadeUpVariant, VIEWPORT_ONCE } from "@/lib/animations";
import { cn } from "@/lib/utils";

type FilterCategory = "All" | ProjectCategory;

const FILTER_OPTIONS: FilterCategory[] = ["All", "Web", "Mobile", "Data"];

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelect: (project: ProjectItem) => void;
  prefersReducedMotion: boolean;
}

/**
 * Individual project card with subtle 3D tilt/lift on hover, preview image zoom,
 * tech tags, conditional Live Demo / GitHub buttons, and modal trigger.
 */
function ProjectCard({
  project,
  index,
  onSelect,
  prefersReducedMotion,
}: ProjectCardProps) {
  const cardRef = React.useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), {
    stiffness: 260,
    damping: 22,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width - 0.5;
    const yPct = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const hasLiveDemo = Boolean(project.liveUrl?.trim());
  const hasRepo = Boolean(project.repoUrl?.trim());

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      viewport={VIEWPORT_ONCE}
      transition={{
        duration: 0.45,
        delay: prefersReducedMotion ? 0 : index * 0.08,
        ease: EASE_OUT_EXPO,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
      }
      className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-4 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 dark:hover:shadow-accent-glow"
    >
      {/* Interactive trigger region for opening project modal */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
        aria-label={`View details for ${project.title}`}
      >
        <div className="relative w-full">
          <ProjectPreview
            title={project.title}
            category={project.category}
            imageUrl={project.imageUrl}
            imageAlt={project.imageAlt}
            className="aspect-[16/10] w-full"
            imageClassName="transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <span className="absolute top-3 right-3 z-20 inline-flex items-center gap-1 rounded-full border border-border/80 bg-surface/85 px-2.5 py-1 text-[11px] font-medium text-foreground backdrop-blur">
            {project.category}
            <ArrowUpRight
              className="h-3 w-3 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text"
              aria-hidden="true"
            />
          </span>
        </div>

        <div className="mt-4 flex flex-1 flex-col gap-2.5 px-1">
          <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent-text">
            {project.title}
          </h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {project.summary}
          </p>
        </div>
      </button>

      {/* Tech tags & external links */}
      <div className="mt-5 flex flex-col gap-4 px-1 pb-1">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Tag key={tag} tone="neutral">
              {tag}
            </Tag>
          ))}
        </div>

        {(hasLiveDemo || hasRepo) && (
          <div className="flex flex-wrap items-center gap-2 border-t border-border/80 pt-3.5">
            {hasLiveDemo && project.liveUrl && (
              <Button
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                size="sm"
              >
                <span>Live Demo</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            )}

            {hasRepo && project.repoUrl && (
              <Button
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                size="sm"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </Button>
            )}

            <button
              type="button"
              onClick={() => onSelect(project)}
              className="ml-auto text-xs font-medium text-muted-foreground transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              Details
            </button>
          </div>
        )}
      </div>
    </motion.article>
  );
}

interface ProjectsProps {
  projects: ProjectItem[];
}

/**
 * Projects section with All / Web / Mobile / Data category filtering,
 * interactive 3D-tilt cards, scroll-reveal stagger, and detail modal.
 */
export function Projects({ projects }: ProjectsProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeFilter, setActiveFilter] = React.useState<FilterCategory>("All");
  const [selectedProject, setSelectedProject] =
    React.useState<ProjectItem | null>(null);

  const filteredProjects = React.useMemo(() => {
    if (activeFilter === "All") return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter, projects]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-24 py-20 sm:py-28"
    >
      <Container className="flex flex-col gap-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <motion.div
            variants={fadeUpVariant}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
          >
            <SectionHeading
              headingId="projects-heading"
              eyebrow="Projects"
              title="Selected Work"
              description="Web, mobile, and data analytics projects — click any card for full details."
            />
          </motion.div>

          {/* Category filter pills */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-2xl border border-border bg-surface p-1 shadow-sm sm:rounded-full"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveFilter(category)}
                  aria-pressed={isSelected}
                  className={cn(
                    "relative rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3.5 sm:text-sm",
                    isSelected
                      ? "text-accent-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project cards grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                onSelect={setSelectedProject}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
