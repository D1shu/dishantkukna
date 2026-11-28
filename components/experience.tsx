"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Building2, Calendar, CheckCircle2 } from "lucide-react";
import type { ExperienceItem } from "@/data/portfolio";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Tag } from "@/components/tag";
import { EASE_OUT_EXPO, fadeUpVariant, VIEWPORT_ONCE } from "@/lib/animations";

interface ExperienceProps {
  experience: ExperienceItem[];
}

/**
 * Experience section presenting work/internship history with a subtle left
 * accent line, company icon, and scroll-reveal animations.
 */
export function Experience({ experience }: ExperienceProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-24 py-20 sm:py-28"
    >
      <Container className="flex flex-col gap-10">
        <motion.div
          variants={fadeUpVariant}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <SectionHeading
            headingId="experience-heading"
            eyebrow="Experience"
            title="Work Experience"
          />
        </motion.div>

        {/* Experience timeline / card list */}
        <div className="flex flex-col gap-6">
          {experience.map((item, index) => (
            <motion.div
              key={item.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{
                duration: 0.5,
                delay: prefersReducedMotion ? 0 : index * 0.1,
                ease: EASE_OUT_EXPO,
              }}
            >
              <Card
                interactive
                className="relative overflow-hidden pl-7 sm:p-8 sm:pl-9"
              >
                {/* Subtle left accent line */}
                <span
                  aria-hidden="true"
                  className="absolute top-5 bottom-5 left-0 w-1 rounded-r-full bg-gradient-to-b from-accent via-accent/70 to-accent/20"
                />

                <div className="flex flex-col gap-5">
                  {/* Header row: company icon, role & company, period */}
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="flex items-start gap-4">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-soft text-accent-text">
                        <Building2 className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-1">
                        <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                          {item.role}
                        </h3>
                        <p className="text-sm font-medium text-accent-text sm:text-base">
                          {item.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <Tag tone="neutral" className="gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-accent-text" aria-hidden="true" />
                        <span>{item.period}</span>
                      </Tag>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="flex flex-col gap-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {item.bullets.map((bullet, bulletIdx) => (
                      <motion.li
                        key={bullet}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, x: -8 }
                        }
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{
                          duration: 0.35,
                          delay: prefersReducedMotion ? 0 : 0.12 + bulletIdx * 0.08,
                          ease: EASE_OUT_EXPO,
                        }}
                        className="flex items-start gap-2.5"
                      >
                        <CheckCircle2
                          className="mt-1 h-4 w-4 shrink-0 text-accent-text"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {item.technologies.map((tech) => (
                      <Tag key={tech} tone="accent">
                        {tech}
                      </Tag>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
