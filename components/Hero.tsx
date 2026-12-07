"use client";

import Image from "next/image";
import { profile } from "@/data/portfolioData";

const title = "RAJA K C";
const subtitle = "AI & Data Science Student\nFull Stack Developer";
const socialLinks = [
  { label: "GitHub", href: profile.githubUrl },
  { label: "LinkedIn", href: profile.linkedinUrl },
  { label: "Email", href: `mailto:${profile.email}` },
];

export default function Hero() {
  return (
    <section id="home" className="px-4 py-20 sm:px-6 sm:py-24">
      <div className="mx-auto grid max-w-[1040px] items-center gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-12">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            Portfolio / AI Product Builder / 2026
          </p>

          <h1 className="mt-4 text-[48px] font-semibold leading-[1.06] tracking-[-0.03em] text-[var(--text)] sm:text-[60px] lg:text-[72px]">
            {title}
          </h1>

          <p className="mt-5 text-xl font-semibold leading-snug text-[var(--text)] sm:text-2xl">
            {subtitle.split("\n").map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </p>

          <p className="mt-5 max-w-[65ch] text-[16px] leading-[1.7] text-[var(--muted)] sm:text-[17px]">
            Building full stack applications, AI-powered solutions, and IoT
            systems that connect clean interfaces with practical engineering.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#projects"
              className="inline-flex h-11 items-center justify-center rounded-[10px] bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-fg)] transition-colors hover:bg-[var(--accent-hover)]"
            >
              View Projects
            </a>
            <a
              href={profile.resumeUrl}
              className="inline-flex h-11 items-center justify-center rounded-[10px] border border-[var(--border)] bg-[var(--surface)] px-6 text-sm font-medium text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              Download Resume
            </a>
          </div>

          <div className="mt-8 flex flex-wrap gap-6 text-sm text-[var(--muted)]">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={link.href.startsWith("mailto:") ? undefined : "noreferrer"}
                className="underline-offset-4 transition-colors hover:text-[var(--accent)] hover:underline"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="flex justify-start md:justify-end">
          <div className="relative h-56 w-56 overflow-hidden rounded-full border border-[var(--border)] bg-[var(--surface)] sm:h-64 sm:w-64 lg:h-72 lg:w-72">
            <Image
              src="/raja.jpg"
              alt="Raja K C"
              width={400}
              height={400}
              quality={95}
              priority
              className="h-full w-full object-cover object-[center_5%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
