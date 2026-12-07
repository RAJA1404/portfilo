"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Project } from "@/data/portfolioData";

type ProjectCaseStudyModalProps = {
  project: Project | null;
  onClose: () => void;
};

type CaseStudyListProps = {
  title: string;
  items: string[];
};

function CaseStudyList({ title, items }: CaseStudyListProps) {
  return (
    <section className="rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-5">
      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
        {title}
      </h4>
      <ul className="mt-4 space-y-2.5 text-sm leading-[1.7] text-[var(--muted)]">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) {
      return;
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__portfolioLenis?.stop();
    window.addEventListener("keydown", closeOnEscape);
    const focusFrame = requestAnimationFrame(() => {
      scrollContainerRef.current?.focus({ preventScroll: true });
    });

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = originalOverflow;
      window.__portfolioLenis?.start();
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [onClose, project]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[90] bg-black/55 px-3 py-3 sm:px-6 sm:py-6"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="presentation"
          onMouseDown={onClose}
        >
          <motion.article
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-case-study-title"
            className="mx-auto flex max-h-[calc(100dvh-1.5rem)] max-w-5xl flex-col overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--surface)] sm:max-h-[calc(100dvh-3rem)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border)] p-5 sm:p-7">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Case Study / {project.status}
                </p>
                <h3
                  id="project-case-study-title"
                  className="mt-2 text-2xl font-semibold leading-tight text-[var(--text)] sm:text-3xl"
                >
                  {project.title}
                </h3>
                <p className="mt-2 max-w-[65ch] text-base leading-[1.7] text-[var(--muted)]">
                  {project.tagline}
                </p>
              </div>
              <button
                type="button"
                className="grid h-10 w-10 shrink-0 place-items-center rounded-[8px] border border-[var(--border)] bg-[var(--bg)] text-base text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                aria-label="Close project case study"
                onClick={onClose}
              >
                ×
              </button>
            </div>

            <div
              ref={scrollContainerRef}
              className="min-h-0 flex-1 touch-pan-y overflow-y-auto overscroll-contain p-5 outline-none sm:p-7"
              data-lenis-prevent
              tabIndex={0}
              aria-label="Scrollable project case study content"
            >
              <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
                <div className="space-y-6">
                  <section className="rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                      Overview
                    </h4>
                    <p className="mt-3 text-sm leading-[1.7] text-[var(--muted)]">
                      {project.caseStudy.overview}
                    </p>
                    <h4 className="mt-5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                      Tech Stack
                    </h4>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {project.technologies.map((technology) => (
                        <span
                          key={technology}
                          className="rounded-[6px] border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--muted)]"
                        >
                          {technology}
                        </span>
                      ))}
                    </div>
                  </section>

                  <section className="grid gap-4 sm:grid-cols-2">
                    <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-5">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                        Problem
                      </h4>
                      <p className="mt-3 text-sm leading-[1.7] text-[var(--muted)]">
                        {project.problem}
                      </p>
                    </div>
                    <div className="rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-5">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                        Solution
                      </h4>
                      <p className="mt-3 text-sm leading-[1.7] text-[var(--muted)]">
                        {project.solution}
                      </p>
                    </div>
                  </section>

                  <CaseStudyList
                    title="Technical Architecture"
                    items={project.caseStudy.architecture}
                  />
                  <CaseStudyList
                    title="My Contributions"
                    items={project.caseStudy.contributions}
                  />
                  <CaseStudyList
                    title="Challenges Faced"
                    items={project.caseStudy.challenges}
                  />
                </div>

                <div className="space-y-6">
                  <section className="overflow-hidden rounded-[12px] border border-[var(--border)] bg-[var(--bg)]">
                    <div className="relative h-52 sm:h-72">
                      {project.caseStudy.screenshots[0] ? (
                        <Image
                          src={project.caseStudy.screenshots[0].src}
                          alt={project.caseStudy.screenshots[0].alt}
                          fill
                          sizes="(min-width: 1024px) 50vw, 100vw"
                          className="object-cover"
                        />
                      ) : null}
                    </div>
                    <div className="border-t border-[var(--border)] p-5">
                      <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                        Screenshots
                      </h4>
                      <p className="mt-2 text-sm text-[var(--muted)]">
                        {project.caseStudy.screenshots[0]?.title ??
                          "Project preview"}
                      </p>
                    </div>
                  </section>

                  <section className="rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-5">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                      Project Metrics
                    </h4>
                    <div className="mt-4 grid gap-3 sm:grid-cols-2">
                      {project.caseStudy.metrics.map((metric) => (
                        <div
                          key={metric}
                          className="rounded-[8px] border border-[var(--border)] bg-[var(--surface)] p-4 text-sm font-medium text-[var(--text)]"
                        >
                          {metric}
                        </div>
                      ))}
                    </div>
                  </section>

                  <CaseStudyList
                    title="Core Features"
                    items={project.caseStudy.coreFeatures}
                  />
                  <CaseStudyList
                    title="Key Learnings"
                    items={project.caseStudy.learnings}
                  />
                  <CaseStudyList
                    title="Future Scope"
                    items={project.caseStudy.futureScope}
                  />
                </div>
              </div>
            </div>
          </motion.article>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
