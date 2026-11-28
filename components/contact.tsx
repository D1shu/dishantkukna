"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import type { ContactInfo, SocialLink, SocialPlatform } from "@/data/portfolio";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";
import { EASE_OUT_EXPO, fadeUpVariant, VIEWPORT_ONCE } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface ContactProps {
  contact: ContactInfo;
  socialLinks: SocialLink[];
}

interface FormValues {
  name: string;
  email: string;
  message: string;
  botcheck: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitStatus =
  | { state: "idle" }
  | { state: "submitting" }
  | { state: "success"; message: string }
  | { state: "error"; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const socialIconMap: Partial<
  Record<SocialPlatform, React.ComponentType<{ className?: string }>>
> = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
};

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = "Please enter a valid email address.";
  }

  if (trimmedMessage.length < 10) {
    errors.message = "Please write a message of at least 10 characters.";
  }

  return errors;
}

/**
 * Contact section with availability details on the left and a Web3Forms-powered
 * contact form with client-side validation and honeypot spam protection on the right.
 */
export function Contact({ contact, socialLinks }: ContactProps) {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [values, setValues] = React.useState<FormValues>({
    name: "",
    email: "",
    message: "",
    botcheck: false,
  });
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [status, setStatus] = React.useState<SubmitStatus>({ state: "idle" });

  const handleFieldChange = (
    field: "name" | "email" | "message",
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status.state === "success" || status.state === "error") {
      setStatus({ state: "idle" });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Honeypot check: silently ignore automated bot submissions.
    if (values.botcheck) {
      return;
    }

    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();
    if (!accessKey || accessKey === "your_web3forms_access_key_here") {
      setStatus({
        state: "error",
        message:
          "Contact form is not configured yet. Please add NEXT_PUBLIC_WEB3FORMS_KEY to your .env.local file or email me directly.",
      });
      return;
    }

    setStatus({ state: "submitting" });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: values.name.trim(),
          email: values.email.trim(),
          replyto: values.email.trim(),
          message: values.message.trim(),
          subject: `Portfolio inquiry from ${values.name.trim()}`,
          from_name: "Dishant Patel Portfolio",
          botcheck: "",
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (response.ok && data.success) {
        setValues({ name: "", email: "", message: "", botcheck: false });
        setErrors({});
        setStatus({
          state: "success",
          message:
            "Thanks for reaching out! Your message has been sent and I'll reply soon.",
        });
      } else {
        setStatus({
          state: "error",
          message:
            data.message ||
            "Something went wrong while sending your message. Please try again or email me directly.",
        });
      }
    } catch {
      setStatus({
        state: "error",
        message:
          "Network error while sending your message. Please check your connection or email me directly.",
      });
    }
  };

  const externalSocials = socialLinks.filter(
    (link) => link.platform === "github" || link.platform === "linkedin"
  );

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 py-20 sm:py-28"
    >
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Heading, friendly text, Available badge, Email, Location, Socials */}
          <motion.div
            variants={fadeUpVariant}
            initial={prefersReducedMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            className="flex flex-col items-start gap-6 lg:col-span-5"
          >
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-800 dark:text-emerald-300">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {contact.availableLabel}
              </span>
            </div>

            <SectionHeading
              headingId="contact-heading"
              eyebrow="Contact"
              title={contact.heading}
              description={contact.description}
            />

            <div className="flex w-full flex-col gap-3 pt-1">
              <a
                href={`mailto:${contact.email}`}
                className="group flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-4 shadow-card transition-all duration-300 hover:border-accent/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:shadow-accent-glow"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-muted-foreground">
                    Email
                  </p>
                  <p className="truncate font-heading text-sm font-semibold text-foreground transition-colors group-hover:text-accent-text">
                    {contact.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3.5 rounded-2xl border border-border bg-surface p-4 shadow-card">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent-text">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Location
                  </p>
                  <p className="font-heading text-sm font-semibold text-foreground">
                    {contact.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Social icon links */}
            <div className="flex items-center gap-3 pt-1">
              {externalSocials.map((link) => {
                const Icon = socialIconMap[link.platform];
                if (!Icon) return null;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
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

          {/* Right column: Contact form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{
              duration: 0.45,
              delay: prefersReducedMotion ? 0 : 0.08,
              ease: EASE_OUT_EXPO,
            }}
            className="lg:col-span-7"
          >
            <Card className="p-6 sm:p-8">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-5"
              >
                {/* Hidden honeypot checkbox for bot protection */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={values.botcheck}
                  onChange={(e) =>
                    setValues((prev) => ({
                      ...prev,
                      botcheck: e.target.checked,
                    }))
                  }
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="hidden"
                />

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-sm font-medium text-foreground"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={(e) =>
                        handleFieldChange("name", e.target.value)
                      }
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={
                        errors.name ? "contact-name-error" : undefined
                      }
                      className={cn(
                        "h-11 w-full rounded-xl border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30",
                        errors.name ? "border-red-500" : "border-border"
                      )}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        className="text-xs text-red-600 dark:text-red-400"
                      >
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-sm font-medium text-foreground"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={(e) =>
                        handleFieldChange("email", e.target.value)
                      }
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "contact-email-error" : undefined
                      }
                      className={cn(
                        "h-11 w-full rounded-xl border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30",
                        errors.email ? "border-red-500" : "border-border"
                      )}
                    />
                    {errors.email && (
                      <p
                        id="contact-email-error"
                        className="text-xs text-red-600 dark:text-red-400"
                      >
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Tell me about your project or opportunity..."
                    value={values.message}
                    onChange={(e) =>
                      handleFieldChange("message", e.target.value)
                    }
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? "contact-message-error" : undefined
                    }
                    className={cn(
                      "w-full resize-y rounded-xl border bg-background px-3.5 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/30",
                      errors.message ? "border-red-500" : "border-border"
                    )}
                  />
                  {errors.message && (
                    <p
                      id="contact-message-error"
                      className="text-xs text-red-600 dark:text-red-400"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Success / Error feedback */}
                {status.state === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-800 dark:text-emerald-300"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{status.message}</span>
                  </div>
                )}

                {status.state === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-sm text-red-700 dark:text-red-300"
                  >
                    <AlertCircle
                      className="mt-0.5 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{status.message}</span>
                  </div>
                )}

                <div className="flex justify-end pt-1">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status.state === "submitting"}
                    className="w-full sm:w-auto"
                  >
                    {status.state === "submitting" ? (
                      <>
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                        <span>Sending...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="h-4 w-4" aria-hidden="true" />
                      </>
                    )}
                  </Button>
                </div>
              </form>
            </Card>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
