"use client";

import { ArrowDown, ArrowUpRight, FileText, Mail, Trophy } from "lucide-react";
import { PROFILE_CONFIG } from "@/data/portfolio";

interface HeroSectionProps {
  sectionProgress: number; // 0..1 within Hero
  lastClickedKey: string | null;
  onExploreWork: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

export function HeroSection({
  sectionProgress,
  lastClickedKey,
  onExploreWork,
  onOpenResume,
  onOpenContact,
}: HeroSectionProps) {
  const isPartB = sectionProgress >= 0.42;

  return (
    <section
      id="hero"
      aria-label="Hero introduction"
      className="relative h-[180vh] w-full pointer-events-none"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col justify-between px-4 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-24">
        <div className="mx-auto flex h-full w-full max-w-[1440px] flex-col justify-between">
          {/* Part A: Floating Callout + ICPC Badge (top/mid right) */}
          <div
            className={`relative flex w-full justify-end transition-all duration-500 ${
              isPartB
                ? "pointer-events-none -translate-y-4 opacity-0"
                : "translate-y-0 opacity-100"
            }`}
          >
            <div className="mt-4 hidden flex-col items-end gap-3 md:flex sm:mt-8 sm:mr-6 md:mr-14 lg:mr-24">
              {/* Handwritten callout + curved arrow pointing toward 3D avatar */}
              <div className="relative flex flex-col items-start">
                <p className="font-hand text-xl sm:text-2xl font-semibold text-ink-strong leading-tight">
                  That&apos;s me.
                  <br />
                  <span className="relative inline-block">
                    Earbuds in, mid-build.
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-pink/80"
                    />
                  </span>
                </p>
                {/* Curved hand-drawn arrow pointing down-left toward Kalva */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 88 54"
                  className="-ml-12 mt-1 h-11 w-16 text-ink-strong/80"
                  fill="none"
                >
                  <path
                    d="M82 4C62 12 40 24 12 44"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M22 45L10 45L14 33"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              {/* Subtle prominent ICPC Regionalist 2026 badge */}
              <div className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-violet/30 bg-surface-pill px-3.5 py-1.5 shadow-[var(--shadow-pill)] backdrop-blur-md">
                <Trophy className="h-3.5 w-3.5 text-violet" />
                <span className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-strong">
                  ICPC Regionalist 2026
                </span>
              </div>
            </div>
          </div>

          {/* Bottom Split: Part A vs Part B */}
          <div className="relative w-full">
            {/* Part A Bottom: Headline left, Bio & CTAs right */}
            <div
              className={`flex flex-col gap-3 sm:gap-5 transition-all duration-500 lg:flex-row lg:items-end lg:justify-between lg:gap-6 ${
                isPartB
                  ? "pointer-events-none translate-y-6 opacity-0"
                  : "translate-y-0 opacity-100"
              }`}
            >
              {/* Bottom-left bold display headline */}
              <div className="max-w-xl">
                <div className="pointer-events-auto mb-2.5 inline-flex items-center gap-2 rounded-full border border-violet/30 bg-surface-pill px-3 py-1 shadow-[var(--shadow-pill)] backdrop-blur-md md:hidden">
                  <Trophy className="h-3.5 w-3.5 text-violet" />
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-strong">
                    ICPC Regionalist 2026
                  </span>
                </div>
                <div className="w-fit rounded-2xl border border-border/50 bg-card-elevated/80 px-4 py-3 shadow-[var(--shadow-pill)] backdrop-blur-md lg:w-auto lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none">
                  <h1 className="text-[2.05rem] font-extrabold tracking-[-0.035em] text-ink-strong leading-[0.98] sm:text-5xl lg:text-[4.15rem]">
                    I build
                    <br />
                    intelligent systems
                    <br />
                    &amp; software.
                  </h1>
                </div>
              </div>

              {/* Bottom-right bio + CTAs */}
              <div
                className={`max-w-md space-y-4 rounded-2xl border border-border/60 bg-card-elevated/75 p-4 backdrop-blur-md lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none ${
                  isPartB ? "pointer-events-none" : "pointer-events-auto"
                }`}
              >
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
                  {PROFILE_CONFIG.subheadline}
                </p>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={onExploreWork}
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs sm:text-[13px] font-semibold text-card shadow-[var(--shadow-pill)] transition-transform hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <span>Explore My Work</span>
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenResume}
                    className="studio-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs sm:text-[13px] font-medium text-ink transition-colors hover:border-border-strong cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5 text-violet" />
                    <span>View Resume</span>
                  </button>

                  <button
                    type="button"
                    onClick={onOpenContact}
                    className="studio-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-xs sm:text-[13px] font-medium text-ink transition-colors hover:border-border-strong cursor-pointer"
                  >
                    <Mail className="h-3.5 w-3.5 text-muted" />
                    <span>Get In Touch</span>
                  </button>
                </div>

                {/* GitHub & LinkedIn quick links */}
                <div className="flex items-center gap-4 pt-0.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  <a
                    href={PROFILE_CONFIG.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-ink-strong transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <span aria-hidden="true" className="text-muted-soft">
                    ·
                  </span>
                  <a
                    href={PROFILE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-ink-strong transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <span aria-hidden="true" className="text-muted-soft">
                    ·
                  </span>
                  <span className="text-violet font-medium">Scroll to Snap ↓</span>
                </div>
              </div>
            </div>

            {/* Part B Bottom: Centered Keyboard Reveal Caption */}
            <div
              className={`pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center text-center transition-all duration-500 ${
                isPartB
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0"
              }`}
            >
              <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-muted">
                {PROFILE_CONFIG.fullName}
              </p>
              <p className="mt-1 text-base sm:text-xl font-bold tracking-tight text-ink-strong">
                AI Engineer · Software Developer · ICPC Regionalist 2026
              </p>
              {lastClickedKey && (
                <span className="mt-2 rounded-full border border-violet/30 bg-violet-soft px-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-violet">
                  Key [{lastClickedKey}] Pressed
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
