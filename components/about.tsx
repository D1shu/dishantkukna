"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Briefcase,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  MapPin,
} from "lucide-react";
import type { EducationItem, Profile } from "@/data/portfolio";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Tag } from "@/components/tag";
import { EASE_OUT_EXPO, fadeUpVariant, VIEWPORT_ONCE } from "@/lib/animations";

interface AboutProps {
  profile: Profile;
  education: EducationItem[];
}

const statIcons = {
  projects: FolderGit2,
  internship: Briefcase,
  degree: GraduationCap,
} as const;

/**
 * About section featuring a scroll-revealed bio + photo card, highlight stats,
 * CV link, and a staggered vertical "My Journey" education timeline.
 */
export function About({ profile, education }: AboutProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 py-20 sm:py-28"
    >
      <Container className="flex flex-col gap-12 sm:gap-14">
        <motion.div
          variants={fadeUpVariant}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <SectionHeading
            headingId="about-heading"
            eyebrow="About"
            title="About Me"
          />
        </motion.div>

        {/* Top two-column bio + photo layout */}
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Photo card */}
          <motion.div
            variants={fadeUpVariant}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="lg:col-span-5"
          >
            <Card className="overflow-hidden p-3">
              <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-xl bg-surface-muted">
                <Image
                  src={profile.avatarUrl}
                  alt={profile.avatarAlt}
                  fill
                  sizes="(max-width: 640px) calc(100vw - 56px), (max-width: 1024px) calc(100vw - 72px), 380px"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center gap-2 px-1 pb-1 text-xs text-muted-foreground">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-accent-text" aria-hidden="true" />
                <span>{profile.location}</span>
              </div>
            </Card>
          </motion.div>

          {/* Right: First-person bio, highlight stats row, View CV CTA */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.5, delay: 0.08, ease: EASE_OUT_EXPO }}
            className="flex flex-col items-start gap-6 lg:col-span-7"
          >
            <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
              {profile.bio}
            </p>

            {/* Row of small highlight stats */}
            <div
              className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3"
              aria-label="Key highlights"
            >
              {profile.stats.map((stat) => {
                const Icon =
                  statIcons[stat.id as keyof typeof statIcons] ?? GraduationCap;
                return (
                  <Card
                    key={stat.id}
                    className="flex items-center gap-3 px-4 py-3.5"
                  >
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-heading text-sm font-semibold text-foreground">
                      {stat.label}
                    </span>
                  </Card>
                );
              })}
            </div>

            <Button
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
              size="md"
            >
              <span>{profile.viewCvLabel}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>

        {/* Vertical animated timeline: "My Journey" */}
        <div className="flex flex-col gap-6 pt-2">
          <motion.div
            variants={fadeUpVariant}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex items-center gap-2.5"
          >
            <GraduationCap className="h-5 w-5 text-accent-text" aria-hidden="true" />
            <h3 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
              My Journey
            </h3>
          </motion.div>

          <div className="relative pl-6 sm:pl-8">
            {/* Animated vertical timeline line */}
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              style={{ originY: 0 }}
              className="absolute top-3 bottom-3 left-[7px] w-px bg-gradient-to-b from-accent via-border to-transparent sm:left-[9px]"
            />

            <ol className="flex flex-col gap-6">
              {education.map((item, index) => (
                <motion.li
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -12, y: 12 }}
                  whileInView={{ opacity: 1, x: 0, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.45,
                    delay: prefersReducedMotion ? 0 : index * 0.14,
                    ease: EASE_OUT_EXPO,
                  }}
                  className="relative"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className={
                      item.isCurrent
                        ? "absolute top-6 -left-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent bg-background sm:-left-8 sm:h-5 sm:w-5"
                        : "absolute top-6 -left-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-border bg-surface sm:-left-8 sm:h-5 sm:w-5"
                    }
                  >
                    <span
                      className={
                        item.isCurrent
                          ? "h-1.5 w-1.5 rounded-full bg-accent sm:h-2 sm:w-2"
                          : "h-1.5 w-1.5 rounded-full bg-muted-foreground/60"
                      }
                    />
                  </span>

                  <Card interactive className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h4 className="font-heading text-base font-semibold text-foreground sm:text-lg">
                            {item.degree}
                          </h4>
                          {item.isCurrent && (
                            <Tag tone="accent">
                              <span
                                className="h-1.5 w-1.5 rounded-full bg-accent"
                                aria-hidden="true"
                              />
                              Current
                            </Tag>
                          )}
                        </div>
                        <p className="text-sm font-medium text-foreground/90 sm:text-base">
                          {item.institution}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Tag tone="neutral">{item.period}</Tag>
                        {item.grade && <Tag tone="success">{item.grade}</Tag>}
                      </div>
                    </div>
                  </Card>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
