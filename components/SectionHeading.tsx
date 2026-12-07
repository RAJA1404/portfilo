type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-[65ch]">
      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
        {eyebrow}
      </p>
      <h2 className="mt-2 text-[32px] font-semibold leading-[1.2] tracking-tight text-[var(--text)]">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-[16px] leading-[1.7] text-[var(--muted)] sm:text-[17px]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
