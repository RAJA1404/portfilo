import { education, focusAreas, profile } from "@/data/portfolioData";
import MotionSection from "./MotionSection";
import SectionHeading from "./SectionHeading";

const metrics = [
  { label: "Internships", value: "2" },
  { label: "Major Projects", value: "3" },
  { label: "Team Leader", value: "Admin" },
  { label: "Stack", value: "MERN" },
];

export default function About() {
  return (
    <MotionSection id="about">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <SectionHeading
          eyebrow="About"
          title="Engineering AI, web, and IoT solutions for real problems."
          description="Raja K C is an Artificial Intelligence and Data Science student building MERN stack applications, AI-assisted workflows, and IoT systems with clear product use cases."
        />
        <div className="space-y-6">
          <p className="max-w-[65ch] text-xl font-medium leading-[1.6] text-[var(--text)] sm:text-2xl">
            I build software around practical problems: full-stack dashboards,
            REST APIs, AI prototypes, and IoT systems that connect data,
            devices, and users.
          </p>
          <p className="max-w-[65ch] text-[16px] leading-[1.7] text-[var(--muted)] sm:text-[17px]">
            Currently pursuing {education.degree} at {education.institution},
            {` ${education.location}`}. My work is centered on React, Node.js,
            Express, MongoDB, TensorFlow, and embedded systems, with
            RightToKnow as my flagship full-stack platform and the College LMS
            Portal showing MERN team leadership.
          </p>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <p className="text-2xl font-semibold text-[var(--text)]">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {focusAreas.map((area) => (
              <span
                key={area}
                className="rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs text-[var(--muted)]"
              >
                {area}
              </span>
            ))}
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex h-11 w-full items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:w-auto"
          >
            Start a conversation
          </a>
        </div>
      </div>
    </MotionSection>
  );
}
