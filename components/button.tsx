"use client";

import * as React from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Enables a subtle magnetic pull on fine-pointer desktop devices. */
  magnetic?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-accent-foreground border border-transparent hover:bg-accent-hover shadow-sm dark:shadow-accent-glow",
  outline:
    "bg-surface text-foreground border border-border hover:border-accent/50 hover:bg-surface-muted",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs",
  md: "h-10 px-5 text-sm",
  lg: "h-11 px-6 text-sm sm:text-base",
};

const sharedClasses =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50";

/**
 * Reusable button supporting `primary` and `outline` variants and subtle
 * GPU-composited magnetic hover on desktop pointers.
 */
export function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    magnetic = true,
    className,
    children,
  } = props;

  const prefersReducedMotion = useReducedMotion() ?? false;
  const wrapperRef = React.useRef<HTMLSpanElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 320, damping: 20, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 320, damping: 20, mass: 0.4 });

  const isDisabled = "disabled" in props && Boolean(props.disabled);
  const magneticActive = magnetic && !prefersReducedMotion && !isDisabled;

  const handleMouseMove = (event: React.MouseEvent<HTMLSpanElement>) => {
    if (!magneticActive || !wrapperRef.current) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const rect = wrapperRef.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    rawX.set(Math.max(-5, Math.min(5, offsetX * 0.2)));
    rawY.set(Math.max(-5, Math.min(5, offsetY * 0.2)));
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const classes = cn(
    sharedClasses,
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  let control: React.ReactNode;

  if (typeof props.href === "string") {
    const {
      href,
      variant: _variant,
      size: _size,
      magnetic: _magnetic,
      className: _className,
      children: _children,
      ...anchorProps
    } = props;
    void _variant;
    void _size;
    void _magnetic;
    void _className;
    void _children;

    const isExternal =
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("#");

    control = isExternal ? (
      <a href={href} className={classes} {...anchorProps}>
        {children}
      </a>
    ) : (
      <Link href={href} className={classes} {...anchorProps}>
        {children}
      </Link>
    );
  } else {
    const {
      type = "button",
      variant: _variant,
      size: _size,
      magnetic: _magnetic,
      className: _className,
      children: _children,
      ...buttonProps
    } = props;
    void _variant;
    void _size;
    void _magnetic;
    void _className;
    void _children;

    control = (
      <button type={type} className={classes} {...buttonProps}>
        {children}
      </button>
    );
  }

  return (
    <motion.span
      ref={wrapperRef}
      style={magneticActive ? { x, y } : undefined}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "inline-flex",
        className?.includes("w-full") && "w-full sm:w-auto"
      )}
    >
      {control}
    </motion.span>
  );
}
