"use client";

import { experiences } from "@/data/portfolioData";
import MotionSection from "./MotionSection";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  return (
    <MotionSection id="experience">
      <SectionHeading
        eyebrow="Experience"
        title="Professional growth through AI and machine learning internships."
      />
      <div className="mx-auto max-w-4xl">
        <div className="relative">
          <div className="absolute left-3.5 top-0 h-full w-px bg-[var(--border)] sm:left-1/2" />
          {experiences.map((experience, index) => (
            <div
              key={experience.company}
              className={`relative mb-8 flex last:mb-0 sm:mb-10 ${
                index % 2 === 0 ? "sm:justify-start" : "sm:justify-end"
              }`}
            >
              <div className="absolute left-1.5 top-7 z-10 grid h-4 w-4 place-items-center rounded-full border border-[var(--accent)] bg-[var(--bg)] sm:left-1/2 sm:-translate-x-1/2">
                <div className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              </div>
              <article
                className={`ml-10 w-full rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-6 sm:ml-0 sm:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? "sm:mr-auto" : "sm:ml-auto"
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {experience.period}
                </p>
                <h3 className="mt-2 text-xl font-semibold text-[var(--text)]">
                  {experience.company}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--muted)]">
                  {experience.role}
                </p>
                <p className="mt-4 max-w-[65ch] text-[16px] leading-[1.7] text-[var(--muted)]">
                  {experience.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-[6px] border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--muted)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </MotionSection>
  );
}
