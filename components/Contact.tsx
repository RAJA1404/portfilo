"use client";

import { FormEvent, useState } from "react";
import { profile } from "@/data/portfolioData";
import MotionSection from "./MotionSection";
import SectionHeading from "./SectionHeading";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<FormState>;

const initialForm: FormState = {
  name: "",
  email: "",
  message: "",
};

const socialLinks = [
  { label: "GitHub", href: profile.githubUrl },
  { label: "LinkedIn", href: profile.linkedinUrl },
  { label: "Email", href: `mailto:${profile.email}` },
];

const formspreeEndpoint = "https://formspree.io/f/YOUR_FORM_ID"; // TODO: Replace with your Formspree form ID

function validateForm(form: FormState) {
  const errors: FormErrors = {};

  if (form.name.trim().length < 2) {
    errors.name = "Please enter your name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (form.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }

  return errors;
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSent, setIsSent] = useState(false);
  const [formError, setFormError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setIsSent(false);
    setFormError("");
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors = validateForm(form);
    setErrors(nextErrors);
    setFormError("");

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(formspreeEndpoint, {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error("Formspree request failed");
      }

      setIsSent(true);
      setForm(initialForm);
    } catch {
      setIsSent(false);
      setFormError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <MotionSection id="contact">
      <SectionHeading
        eyebrow="Contact"
        title="The next build starts with a message."
        description="For internships, full-stack roles, AI projects, or collaboration opportunities, contact Raja directly."
      />
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <aside className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Contact Details
          </p>
          <h3 className="mt-3 text-xl font-semibold text-[var(--text)] sm:text-2xl">
            Raja K C
          </h3>
          <div className="mt-6 space-y-4">
            <div>
              <p className="text-xs text-[var(--muted)]">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-1 block break-words text-sm font-medium text-[var(--text)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline sm:text-base"
              >
                {profile.email}
              </a>
            </div>
            <div>
              <p className="text-xs text-[var(--muted)]">Phone</p>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="mt-1 block text-sm font-medium text-[var(--text)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline sm:text-base"
              >
                {profile.phone}
              </a>
            </div>
          </div>
          <div className="mt-6">
            <p className="text-xs font-medium text-[var(--muted)]">
              Social Links
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={
                    link.href.startsWith("mailto:") ? undefined : "noreferrer"
                  }
                  className="inline-flex h-9 items-center rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3.5 text-xs font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
          >
            Email Raja
          </a>
        </aside>

        <form
          onSubmit={handleSubmit}
          className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-6"
          noValidate
        >
          {isSent ? (
            <div className="mb-5 rounded-[8px] border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300">
              Message validated successfully. Please send it through email to
              continue the conversation.
            </div>
          ) : null}
          {formError ? (
            <div className="mb-5 rounded-[8px] border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
              {formError}
            </div>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-medium text-[var(--text)]">
                Name
              </span>
              <input
                value={form.name}
                onChange={(event) => updateField("name", event.target.value)}
                className="mt-1.5 h-11 w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 focus:outline-none"
                placeholder="Your name"
              />
              {errors.name ? (
                <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                  {errors.name}
                </p>
              ) : null}
            </label>
            <label className="block">
              <span className="text-sm font-medium text-[var(--text)]">
                Email
              </span>
              <input
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                className="mt-1.5 h-11 w-full rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 focus:outline-none"
                placeholder="you@example.com"
                type="email"
              />
              {errors.email ? (
                <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                  {errors.email}
                </p>
              ) : null}
            </label>
          </div>
          <label className="mt-4 block">
            <span className="text-sm font-medium text-[var(--text)]">
              Message
            </span>
            <textarea
              value={form.message}
              onChange={(event) => updateField("message", event.target.value)}
              className="mt-1.5 min-h-36 w-full resize-none rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 focus:outline-none"
              placeholder="Tell Raja about the role, project, or collaboration."
            />
            {errors.message ? (
              <p className="mt-1.5 text-xs text-red-600 dark:text-red-400">
                {errors.message}
              </p>
            ) : null}
          </label>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60 sm:w-auto"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-11 w-full items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-6 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:w-auto"
            >
              Open Email
            </a>
          </div>
        </form>
      </div>
    </MotionSection>
  );
}
