"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, Mail } from "lucide-react";
import type { Profile, SocialLink, SocialPlatform } from "@/data/portfolio";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { createStaggerContainer, fadeUpVariant } from "@/lib/animations";

interface HeroProps {
  profile: Profile;
  socialLinks: SocialLink[];
}

const socialIcons: Record<
  SocialPlatform,
  React.ComponentType<{ className?: string }>
> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  email: Mail,
};

/**
 * Cycles through role titles with a smooth typing and deleting animation.
 * Falls back to displaying the first role immediately if reduced motion is enabled.
 */
function useTypewriter(roles: string[], disabled: boolean): string {
  const [roleIndex, setRoleIndex] = React.useState(0);
  const [charCount, setCharCount] = React.useState(roles[0]?.length ?? 0);
  const [isDeleting, setIsDeleting] = React.useState(false);

  React.useEffect(() => {
    if (disabled || roles.length === 0) return;

    const currentRole = roles[roleIndex] ?? "";
    let timeoutMs = isDeleting ? 35 : 65;

    if (!isDeleting && charCount === currentRole.length) {
      timeoutMs = 1800;
    } else if (isDeleting && charCount === 0) {
      timeoutMs = 300;
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting && charCount < currentRole.length) {
        setCharCount((c) => c + 1);
      } else if (!isDeleting && charCount === currentRole.length) {
        setIsDeleting(true);
      } else if (isDeleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setIsDeleting(false);
        setRoleIndex((idx) => (idx + 1) % roles.length);
      }
    }, timeoutMs);

    return () => window.clearTimeout(timer);
  }, [charCount, disabled, isDeleting, roleIndex, roles]);

  if (disabled) {
    return roles[0] ?? "";
  }
  const activeRole = roles[roleIndex] ?? "";
  return activeRole.slice(0, charCount);
}

const containerVariants = createStaggerContainer(0.09, 0.05);
const itemVariants = fadeUpVariant;

/**
 * Hero section with animated background grid & gradient blobs, availability badge,
 * staggered entrance animations, typing subtitle, CTAs, and floating portrait.
 */
export function Hero({ profile, socialLinks }: HeroProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const typedRole = useTypewriter(profile.roles, prefersReducedMotion);

  const handleViewProjects = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const projectsEl = document.getElementById("projects");
    if (projectsEl) {
      event.preventDefault();
      projectsEl.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", "#projects");
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100vh-1rem)] items-center overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Subtle grid + animated gradient blobs background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.35] dark:opacity-[0.2]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 75% 65% at 50% 40%, black 30%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 65% at 50% 40%, black 30%, transparent 100%)",
          }}
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, 24, -12, 0],
                  y: [0, -18, 14, 0],
                }
          }
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-24 left-1/4 h-80 w-80 -translate-x-1/2 rounded-full bg-accent/15 blur-3xl dark:bg-accent/20"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -20, 16, 0],
                  y: [0, 20, -12, 0],
                }
          }
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-1/3 right-1/6 h-72 w-72 rounded-full bg-indigo-400/10 blur-3xl dark:bg-indigo-500/15"
        />
      </div>

      <Container className="relative z-10">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Intro, typing subtitle, bio, actions */}
          <motion.div
            variants={containerVariants}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            animate="visible"
            className="flex flex-col items-start lg:col-span-7"
          >
            {profile.availability.available && (
              <motion.div variants={itemVariants}>
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  {profile.availability.label}
                </span>
              </motion.div>
            )}

            <motion.h1
              id="hero-heading"
              variants={itemVariants}
              className="mt-6 font-heading text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              {profile.greeting}{" "}
              <span className="bg-gradient-to-r from-indigo-700 via-indigo-600 to-violet-700 bg-clip-text text-transparent dark:from-indigo-300 dark:via-indigo-400 dark:to-violet-300">
                {profile.name}
              </span>
            </motion.h1>

            {/* Animated typing/rotating subtitle */}
            <motion.div
              variants={itemVariants}
              className="mt-4 flex min-h-[2rem] items-center sm:min-h-[2.25rem]"
            >
              <p
                className="font-heading text-lg font-medium text-muted-foreground sm:text-2xl"
                aria-label={profile.roles.join(", ")}
              >
                <span className="text-foreground">{typedRole}</span>
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-5 w-0.5 animate-pulse bg-accent align-middle sm:h-6"
                />
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {profile.shortBio}
            </motion.p>

            {/* Primary CTAs & Social icon buttons */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button
                href="#projects"
                onClick={handleViewProjects}
                variant="primary"
                size="lg"
              >
                {profile.ctaProjectsLabel}
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Button>

              <Button
                href={profile.cvUrl}
                download
                variant="outline"
                size="lg"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                {profile.cvLabel}
              </Button>

              <div
                className="flex items-center gap-2 sm:ml-1"
                role="group"
                aria-label="Social links"
              >
                {socialLinks.map((link) => {
                  const Icon = socialIcons[link.platform];
                  const isExternal = link.href.startsWith("http");

                  return (
                    <a
                      key={link.id}
                      href={link.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={link.label}
                      title={link.label}
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-muted-foreground shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50 hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:shadow-accent-glow"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* Right column: Floating profile portrait with subtle gradient glow */}
          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.94, y: 16 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative">
              {/* Soft gradient halo behind frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2.25rem] bg-gradient-to-tr from-accent/30 via-indigo-400/15 to-transparent blur-2xl dark:from-accent/40 dark:via-indigo-500/20"
              />

              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, -10, 0],
                      }
                }
                transition={{
                  duration: 5.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative overflow-hidden rounded-3xl border border-border/80 bg-surface p-2 shadow-card dark:shadow-accent-glow"
              >
                <div className="relative h-64 w-64 overflow-hidden rounded-2xl sm:h-76 sm:w-76 lg:h-84 lg:w-84">
                  <Image
                    src={profile.avatarUrl}
                    alt={profile.avatarAlt}
                    fill
                    sizes="(max-width: 640px) 256px, (max-width: 1024px) 304px, 336px"
                    className="object-cover"
                    loading="eager"
                    fetchPriority="high"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
