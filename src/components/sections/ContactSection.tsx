"use client";

import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { PROFILE_CONFIG } from "@/data/portfolio";

interface ContactSectionProps {
  isActive?: boolean;
  onOpenContact: () => void;
}

export function ContactSection({
  isActive = true,
  onOpenContact,
}: ContactSectionProps) {
  return (
    <section
      id="contact"
      aria-label="Contact"
      className="relative w-full pointer-events-none lg:min-h-[105vh]"
    >
      <div
        className={`lg:sticky lg:top-0 flex w-full flex-col justify-between px-4 pb-24 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:min-h-screen lg:transition-opacity lg:duration-300 ${
          isActive ? "lg:opacity-100" : "lg:opacity-0"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
          <div aria-hidden="true" className="h-2" />

          {/* Main split matching reference Contact frame */}
          <div className="my-auto grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Side: CTA & Direct Links */}
            <div className={`${isActive ? "pointer-events-auto" : "pointer-events-auto lg:pointer-events-none"} lg:col-span-6 space-y-5`}>
              <p className="section-kicker">( LET&apos;S BUILD SOMETHING )</p>
              <h2 className="text-4xl font-extrabold tracking-[-0.035em] text-ink-strong leading-[0.98] sm:text-6xl">
                Have an intelligent system or product in mind?
              </h2>
              <p className="max-w-md text-sm sm:text-base leading-relaxed text-muted">
                Whether it needs LLM architecture, permission-enforced RAG,
                cross-platform Flutter engineering, or resilient infrastructure —
                let&apos;s connect.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="inline-flex items-center gap-2.5 rounded-full bg-lime px-6 py-3 text-sm font-bold text-lime-ink shadow-[var(--shadow-pill)] transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
                >
                  <span>Let&apos;s talk</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                <a
                  href={`mailto:${PROFILE_CONFIG.email}`}
                  className="studio-pill inline-flex items-center gap-2 rounded-full px-4 py-3 font-mono text-xs text-ink hover:border-border-strong"
                >
                  <Mail className="h-3.5 w-3.5 text-violet" />
                  <span>{PROFILE_CONFIG.email}</span>
                </a>
              </div>

              {/* Quick GitHub & LinkedIn links */}
              <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                <a
                  href={PROFILE_CONFIG.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-ink-strong transition-colors"
                >
                  <span>GitHub (@{PROFILE_CONFIG.githubHandle})</span>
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
              </div>
            </div>

            {/* Right Side on Mobile only (Desktop renders "Say hi." behind 3D Kalva) */}
            <div className="flex flex-col items-center justify-start lg:col-span-6 lg:min-h-[420px]">
              <p className="select-none text-6xl font-extrabold tracking-[-0.04em] text-violet sm:text-7xl lg:hidden">
                Say hi.
              </p>
            </div>
          </div>

          {/* Clean footer line */}
          <div className="border-t border-border/70 pt-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
              © 2026 {PROFILE_CONFIG.fullName.toUpperCase()} · IIIT DHARWAD · AI
              ENGINEER &amp; DISTRIBUTED SYSTEMS
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
