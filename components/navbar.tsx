"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { NavItem } from "@/data/portfolio";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

interface NavbarProps {
  links: NavItem[];
  brandName: string;
  brandInitials: string;
}

/**
 * Floating, centered, pill-shaped navigation bar with blur backdrop,
 * scroll-spy active section highlighting, ThemeToggle, and mobile drawer.
 */
export function Navbar({ links, brandName, brandInitials }: NavbarProps) {
  const [activeId, setActiveId] = React.useState<string>(links[0]?.id ?? "home");
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Track which section is currently in view as the user scrolls.
  React.useEffect(() => {
    const sectionIds = links.map((link) => link.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const updateActiveOnScroll = () => {
      const scrollY = window.scrollY;
      const viewportOffset = window.innerHeight * 0.35;

      // Ensure bottom-most section highlights when scrolled to page bottom.
      if (
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        setActiveId(elements[elements.length - 1].id);
        return;
      }

      let current = elements[0].id;
      for (const el of elements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportOffset) {
          current = el.id;
        }
      }
      setActiveId(current);
    };

    const observer = new IntersectionObserver(
      () => {
        updateActiveOnScroll();
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0, 0.25, 0.5],
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    window.addEventListener("scroll", updateActiveOnScroll, { passive: true });
    updateActiveOnScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateActiveOnScroll);
    };
  }, [links]);

  // Close mobile menu on Escape key or when resizing to desktop.
  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    item: NavItem
  ) => {
    const target = document.getElementById(item.id);
    if (target) {
      event.preventDefault();
      setActiveId(item.id);
      setMobileOpen(false);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", item.href);
    } else {
      setMobileOpen(false);
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-50 px-4 sm:px-6">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex w-full items-center justify-between gap-2 rounded-full border border-border/80 bg-surface/80 px-2.5 py-2 shadow-card backdrop-blur-xl transition-colors duration-300 md:w-auto"
        >
          {/* Brand monogram / home anchor */}
          <a
            href="#home"
            onClick={(e) =>
              handleLinkClick(e, links[0] ?? { id: "home", label: "Home", href: "#home" })
            }
            aria-label={`${brandName} — Back to top`}
            className="inline-flex h-9 min-w-0 items-center gap-2 rounded-full px-2.5 font-heading text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-accent-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:px-3"
          >
            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent-soft text-xs font-bold text-accent-text">
              {brandInitials}
            </span>
            <span className="truncate md:hidden">{brandName}</span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 md:flex">
            {links.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 -z-10 rounded-full border border-accent/25 bg-accent-soft"
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right actions: ThemeToggle + Mobile menu button */}
          <div className="flex items-center gap-1.5">
            <ThemeToggle className="h-9 w-9" />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-menu"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-accent/40 hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile slide-down menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav-menu"
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="pointer-events-auto mt-2 w-full overflow-hidden rounded-2xl border border-border/80 bg-surface/95 p-2 shadow-card backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {links.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item)}
                        aria-current={isActive ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                          isActive
                            ? "bg-accent-soft text-accent-text"
                            : "text-muted-foreground hover:bg-surface-muted hover:text-foreground"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                        )}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
