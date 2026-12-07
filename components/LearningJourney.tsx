import { LearningJourney } from "@/data/portfolioData";
import MotionSection from "./MotionSection";
import SectionHeading from "./SectionHeading";

interface LearningJourneyProps {
  items: LearningJourney[];
}

export default function LearningJourneySection({ items }: LearningJourneyProps) {
  return (
    <MotionSection id="learning-journey">
      <SectionHeading
        eyebrow="Growth Track"
        title="Learning Journey"
        description="Academic focus, project-based practice, and hands-on implementation connected to real portfolio work."
      />
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.title}
            className="rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
              {item.status}
            </p>
            <h3 className="mt-3 text-lg font-semibold text-[var(--text)]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-[1.7] text-[var(--muted)]">
              {item.issuer}
            </p>
          </article>
        ))}
      </div>
    </MotionSection>
  );
}
