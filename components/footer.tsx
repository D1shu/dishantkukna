"use client";

import * as React from "react";
import { ArrowUp, Mail } from "lucide-react";
import type { NavItem, Profile, SocialLink, SocialPlatform } from "@/data/portfolio";
import { Container } from "@/components/container";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

interface FooterProps {
  profile: Profile;
  navLinks: NavItem[];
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
 * Site footer with a short intro, quick section links, social icons,
 * copyright notice, and a smooth "Back to top" button.
 */
export function Footer({ profile, navLinks, socialLinks }: FooterProps) {
  const handleScrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    const target = document.getElementById(item.id);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", item.href);
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.history.replaceState(null, "", "#home");
  };

  return (
    <footer className="border-t border-border bg-surface/60 py-12">
      <Container className="flex flex-col gap-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Short intro */}
          <div className="flex max-w-md flex-col gap-2">
            <span className="font-heading text-lg font-semibold tracking-tight text-foreground">
              {profile.name}
            </span>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {profile.headline}
            </p>
          </div>

          {/* Quick navigation links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {navLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleScrollToSection(e, item)}
                    className="text-sm text-muted-foreground transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-border/80 pt-6 sm:flex-row sm:items-center">
          <p className="text-xs text-muted-foreground sm:text-sm">
            © 2026 Dishant Patel. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2" aria-label="Social links">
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
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleBackToTop}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 text-xs font-medium text-foreground transition-colors hover:border-accent/50 hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}
