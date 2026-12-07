import { profile } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] px-4 py-10 sm:px-6">
      <div className="mx-auto flex max-w-[1040px] flex-col gap-6 text-sm text-[var(--muted)] sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-lg font-semibold tracking-tight text-[var(--text)]">
            {profile.name}
          </p>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Building reliable software.
          </p>
        </div>
        <div className="flex gap-6 font-medium">
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
          >
            GitHub
          </a>
          <a
            href={profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
