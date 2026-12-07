"use client";

import Image from "next/image";
import type { Project } from "@/data/portfolioData";

type ProjectCardProps = {
  project: Project;
  onViewCaseStudy: (project: Project) => void;
};

export default function ProjectCard({
  project,
  onViewCaseStudy,
}: ProjectCardProps) {
  const visibleTech = project.technologies.slice(0, 4);

  return (
    <article className="flex h-full flex-col rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--accent)]">
      <div className="mb-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {project.type}
          </p>
          {project.status ? (
            <span className="rounded-[6px] border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-xs font-medium text-[var(--muted)]">
              {project.status}
            </span>
          ) : null}
        </div>
        <div className="relative mt-4 h-36 overflow-hidden rounded-[8px] border border-[var(--border)] bg-[var(--bg)]">
          {project.imageUrl ? (
            <Image
              src={project.imageUrl}
              alt={project.imageAlt ?? `${project.title} preview`}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover"
            />
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        {project.badge ? (
          <span className="mb-3 w-fit rounded-[6px] border border-[var(--border)] bg-[var(--bg)] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-[var(--accent)]">
            {project.badge}
          </span>
        ) : null}
        <h3 className="text-lg font-semibold text-[var(--text)]">
          {project.title}
        </h3>
        <p className="mt-2 text-[16px] leading-[1.7] text-[var(--muted)]">
          {project.tagline}
        </p>

        {project.role ? (
          <p className="mt-4 text-sm text-[var(--muted)]">
            Role:{" "}
            <span className="font-medium text-[var(--text)]">
              {project.role}
            </span>
          </p>
        ) : null}
        {project.status ? (
          <p className="mt-1 text-sm text-[var(--muted)]">
            Status:{" "}
            <span className="font-medium text-[var(--accent)]">
              {project.status}
            </span>
          </p>
        ) : null}

        <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
          Tech Stack
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {visibleTech.map((technology) => (
            <span
              key={technology}
              className="rounded-[6px] border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1 text-xs text-[var(--muted)]"
            >
              {technology}
            </span>
          ))}
        </div>

        <button
          type="button"
          className="mt-auto inline-flex h-11 w-full items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-5 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] sm:w-fit"
          style={{ marginTop: "1.5rem" }}
          onClick={() => onViewCaseStudy(project)}
        >
          View Case Study
        </button>
      </div>
    </article>
  );
}
