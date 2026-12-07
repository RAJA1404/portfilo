"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  techSkills,
  skillCategoryOrder,
  type TechSkill,
  type SkillCategoryName,
} from "@/data/portfolioData";
import MotionSection from "./MotionSection";
import SectionHeading from "./SectionHeading";
import SkillDetailDrawer from "./SkillDetailDrawer";

export default function Skills() {
  const [activeCategory, setActiveCategory] =
    useState<SkillCategoryName | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<TechSkill | null>(null);

  const filteredSkills = useMemo(() => {
    if (!activeCategory) return techSkills;
    return techSkills.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const groupedSkills = useMemo(() => {
    const groups: Partial<Record<SkillCategoryName, TechSkill[]>> = {};
    for (const skill of filteredSkills) {
      if (!groups[skill.category]) groups[skill.category] = [];
      groups[skill.category]!.push(skill);
    }
    return groups;
  }, [filteredSkills]);

  return (
    <MotionSection id="skills">
      <SectionHeading
        eyebrow="Expertise"
        title="A sharp toolkit for intelligent products."
        description="Technologies I use to build production-ready full-stack systems, AI workflows, and IoT prototypes."
      />

      <div className="mb-10 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory(null)}
          className={`h-9 rounded-[8px] border px-3.5 text-xs font-medium transition-colors sm:text-sm ${
            activeCategory === null
              ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
          }`}
        >
          All
        </button>
        {skillCategoryOrder.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() =>
              setActiveCategory(activeCategory === cat ? null : cat)
            }
            className={`h-9 rounded-[8px] border px-3.5 text-xs font-medium transition-colors sm:text-sm ${
              activeCategory === cat
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]"
                : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="space-y-10">
        {skillCategoryOrder
          .filter((cat) => groupedSkills[cat])
          .map((category) => (
            <div key={category}>
              <div className="mb-4 flex items-center gap-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text)]">
                  {category}
                </h3>
                <div className="h-px flex-1 bg-[var(--border)]" />
                <span className="text-xs font-medium text-[var(--muted)]">
                  {groupedSkills[category]!.length}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {groupedSkills[category]!.map((skill) => (
                  <button
                    key={skill.name}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className="group flex items-center gap-3 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-colors hover:border-[var(--accent)]"
                  >
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-[8px] border border-[var(--border)] bg-[var(--bg)] p-1.5">
                      <Image
                        src={skill.logo}
                        alt={`${skill.name} logo`}
                        width={20}
                        height={20}
                        className="h-5 w-5 object-contain grayscale opacity-80 transition-opacity group-hover:opacity-100"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[var(--text)]">
                        {skill.name}
                      </p>
                      <p className="mt-0.5 text-xs text-[var(--muted)]">
                        {skill.projectsUsedIn.length} project
                        {skill.projectsUsedIn.length !== 1 ? "s" : ""}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
      </div>

      <SkillDetailDrawer
        skill={selectedSkill}
        onClose={() => setSelectedSkill(null)}
      />
    </MotionSection>
  );
}
