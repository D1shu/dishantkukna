"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, Code2, Globe, Smartphone, Wrench } from "lucide-react";
import type { SkillCategory, SkillIconKey } from "@/data/portfolio";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { SectionHeading } from "@/components/section-heading";
import { Tag } from "@/components/tag";
import {
  createStaggerContainer,
  EASE_OUT_EXPO,
  fadeUpVariant,
  staggerItemVariant,
  VIEWPORT_ONCE,
} from "@/lib/animations";
import { cn } from "@/lib/utils";

interface SkillsProps {
  skills: SkillCategory[];
}

const iconMap: Record<
  SkillIconKey,
  React.ComponentType<{ className?: string }>
> = {
  code: Code2,
  globe: Globe,
  smartphone: Smartphone,
  chart: BarChart3,
  wrench: Wrench,
};

const chipListVariants = createStaggerContainer(0.045, 0.08);
const chipVariants = staggerItemVariant;

/**
 * Skills section displaying 5 categorized cards in a balanced responsive grid
 * with hover lift + accent border glow and staggered chip reveal animations.
 */
export function Skills({ skills }: SkillsProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-24 py-20 sm:py-28"
    >
      <Container className="flex flex-col gap-12">
        <motion.div
          variants={fadeUpVariant}
          initial={prefersReducedMotion ? "visible" : "hidden"}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
        >
          <SectionHeading
            headingId="skills-heading"
            eyebrow="Skills"
            title="Skills & Technologies"
            description="Core languages, frameworks, and tools I work with across web, mobile, and data analytics."
          />
        </motion.div>

        {/* 6-column desktop grid lets 5 cards sit cleanly in a 3 + 2 balanced layout */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6">
          {skills.map((group, groupIndex) => {
            const Icon = iconMap[group.icon] ?? Code2;
            const isBottomRowOnDesktop = groupIndex >= 3;
            const isLastOnTablet = groupIndex === skills.length - 1;

            return (
              <motion.div
                key={group.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: prefersReducedMotion ? 0 : groupIndex * 0.06,
                  ease: EASE_OUT_EXPO,
                }}
                className={cn(
                  "h-full",
                  isBottomRowOnDesktop ? "lg:col-span-3" : "lg:col-span-2",
                  isLastOnTablet && "md:col-span-2 lg:col-span-3"
                )}
              >
                <Card className="group flex h-full flex-col gap-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent/55 hover:shadow-accent-glow">
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-soft text-accent-text transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground">
                      {group.category}
                    </h3>
                  </div>

                  <motion.ul
                    variants={chipListVariants}
                    initial={prefersReducedMotion ? "visible" : "hidden"}
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    className="flex flex-wrap gap-2"
                    aria-label={`${group.category} skills`}
                  >
                    {group.items.map((skill) => (
                      <motion.li key={skill} variants={chipVariants}>
                        <Tag
                          tone="neutral"
                          className="group-hover:border-accent/25 group-hover:text-foreground"
                        >
                          {skill}
                        </Tag>
                      </motion.li>
                    ))}
                  </motion.ul>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
