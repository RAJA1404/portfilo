"use client";

import MotionSection from "./MotionSection";
import SectionHeading from "./SectionHeading";

const practices = [
  "Git Version Control",
  "GitHub Workflow",
  "CI/CD Pipeline",
  "Automated Deployment",
  "Responsive Design",
  "Performance Optimization",
];

const workflowSteps = [
  "Code",
  "GitHub",
  "Build & Validation",
  "Vercel Deployment",
  "Live Website",
];

export default function EngineeringPractices() {
  return (
    <MotionSection id="engineering-practices">
      <SectionHeading
        eyebrow="Engineering Practices"
        title="Modern delivery habits behind the portfolio."
        description="A lightweight development workflow focused on version control, validation, deployment, responsive UI, and performance-aware delivery."
      />
      <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-6">
          <span className="inline-flex max-w-full rounded-[6px] border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Automated Deployment via GitHub Actions / Vercel
          </span>
          <p className="mt-5 max-w-[65ch] text-[16px] leading-[1.7] text-[var(--muted)] sm:text-[17px]">
            Portfolio updates follow a GitHub-first workflow with build
            verification before deployment and automatic publishing when changes
            are pushed to the main branch on Vercel.
          </p>
        </article>

        <div className="grid gap-4 sm:grid-cols-2">
          {practices.map((practice) => (
            <div
              key={practice}
              className="flex items-center rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-5 text-sm font-medium text-[var(--text)]"
            >
              {practice}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-6 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-5">
        <div className="grid gap-3 md:grid-cols-5">
          {workflowSteps.map((step, index) => (
            <div key={step} className="relative">
              <div className="rounded-[8px] border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-center text-sm font-medium text-[var(--text)]">
                {step}
              </div>
              {index < workflowSteps.length - 1 ? (
                <div className="mx-auto my-2 h-4 w-px bg-[var(--border)] md:absolute md:-right-3 md:top-1/2 md:mx-0 md:my-0 md:h-px md:w-3 md:-translate-y-1/2" />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
