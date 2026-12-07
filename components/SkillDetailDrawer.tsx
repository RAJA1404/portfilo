"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useCallback } from "react";
import type { TechSkill } from "@/data/portfolioData";

type SkillDetailDrawerProps = {
  skill: TechSkill | null;
  onClose: () => void;
};

export default function SkillDetailDrawer({
  skill,
  onClose,
}: SkillDetailDrawerProps) {
  const drawerRef = useRef<HTMLDivElement>(null);
  const dragStartY = useRef(0);

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!skill) return;

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") handleClose();
    }

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.__portfolioLenis?.stop();
    window.addEventListener("keydown", closeOnEscape);

    const focusFrame = requestAnimationFrame(() => {
      drawerRef.current?.focus({ preventScroll: true });
    });

    return () => {
      cancelAnimationFrame(focusFrame);
      document.body.style.overflow = originalOverflow;
      window.__portfolioLenis?.start();
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [handleClose, skill]);

  return (
    <AnimatePresence>
      {skill ? (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-black/50"
          data-lenis-prevent
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="presentation"
          onMouseDown={handleClose}
        >
          <motion.div
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${skill.name} details`}
            tabIndex={0}
            className="relative w-full max-w-2xl overflow-hidden rounded-t-[12px] border border-b-0 border-[var(--border)] bg-[var(--surface)] outline-none"
            style={{ maxHeight: "70dvh" }}
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            onMouseDown={(e) => e.stopPropagation()}
            drag="y"
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            onDragStart={(_, info) => {
              dragStartY.current = info.point.y;
            }}
            onDragEnd={(_, info) => {
              if (info.offset.y > 100 || info.velocity.y > 500) {
                handleClose();
              }
            }}
          >
            {/* Drag handle */}
            <div className="flex justify-center pb-1 pt-3">
              <div className="h-1 w-10 rounded-full bg-[var(--border)]" />
            </div>

            {/* Scrollable content */}
            <div
              className="overflow-y-auto overscroll-contain px-5 pb-8 pt-4 sm:px-7 sm:pb-10"
              data-lenis-prevent
              style={{ maxHeight: "calc(70dvh - 2rem)" }}
            >
              {/* Header */}
              <div className="flex items-center gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-[10px] border border-[var(--border)] bg-[var(--bg)] p-2">
                  <Image
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    width={32}
                    height={32}
                    className="h-full w-full object-contain grayscale"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xl font-semibold text-[var(--text)] sm:text-2xl">
                    {skill.name}
                  </h3>
                  <p className="mt-0.5 text-sm text-[var(--muted)]">
                    {skill.category}
                    <span className="mx-2 text-[var(--border)]">·</span>
                    {skill.projectsUsedIn.length} project
                    {skill.projectsUsedIn.length !== 1 ? "s" : ""}
                  </p>
                </div>
                <button
                  type="button"
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] border border-[var(--border)] bg-[var(--bg)] text-sm text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
                  aria-label="Close skill details"
                  onClick={handleClose}
                >
                  ✕
                </button>
              </div>

              {/* Projects Used In */}
              <section className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  Projects Used In
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skill.projectsUsedIn.map((project) => (
                    <span
                      key={project}
                      className="rounded-[6px] border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--text)]"
                    >
                      {project}
                    </span>
                  ))}
                </div>
              </section>

              {/* Key Concepts */}
              <section className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                  Key Concepts
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skill.keyConcepts.map((concept) => (
                    <span
                      key={concept}
                      className="rounded-[6px] border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs font-medium text-[var(--muted)]"
                    >
                      {concept}
                    </span>
                  ))}
                </div>
              </section>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
