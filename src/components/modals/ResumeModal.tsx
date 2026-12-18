"use client";

import { ArrowUpRight, Printer, X } from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
  PROFILE_CONFIG,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  if (!open) return null;

  const selectedProjects = PROJECTS.slice(0, 6);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Kalva Bhavik printable resume"
      className="fixed inset-0 z-50 flex items-center justify-center bg-bg-sky/75 p-3 sm:p-6 backdrop-blur-xl print:static print:block print:bg-white print:p-0 print:backdrop-blur-none"
      onClick={onClose}
    >
      <div
        className="studio-card relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl print:max-h-none print:overflow-visible print:rounded-none print:border-0 print:bg-white print:shadow-none"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar (hidden when printing) */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-border bg-card-elevated px-5 py-4 sm:px-8">
          <div>
            <p className="section-kicker">( CURRICULUM VITAE )</p>
            <h2 className="text-lg sm:text-xl font-extrabold text-ink-strong">
              {PROFILE_CONFIG.fullName} — Resume
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-card hover:opacity-90 cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="studio-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-ink hover:border-border-strong cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Resume Sheet */}
        <div className="overflow-y-auto px-6 py-7 sm:px-10 sm:py-8 space-y-6 text-ink print:overflow-visible print:p-0">
          {/* Resume Header */}
          <div className="border-b border-border pb-4 space-y-2">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-strong">
                {PROFILE_CONFIG.fullName}
              </h1>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-violet">
                ICPC Regionalist 2026
              </span>
            </div>
            <p className="text-xs sm:text-sm font-medium text-muted">
              AI Engineer · Distributed Systems · B.Tech CSE (IIIT Dharwad) ·
              Minor in DS &amp; AI (IIT Guwahati)
            </p>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-muted">
              <span>{PROFILE_CONFIG.location}</span>
              <a
                href={`mailto:${PROFILE_CONFIG.email}`}
                className="underline hover:text-ink"
              >
                {PROFILE_CONFIG.email}
              </a>
              <a
                href={PROFILE_CONFIG.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 underline hover:text-ink"
              >
                github.com/{PROFILE_CONFIG.githubHandle}
                <ArrowUpRight className="h-3 w-3 no-print" />
              </a>
              <a
                href={PROFILE_CONFIG.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-0.5 underline hover:text-ink"
              >
                LinkedIn
                <ArrowUpRight className="h-3 w-3 no-print" />
              </a>
            </div>
          </div>

          {/* Education & Honors */}
          <section className="space-y-2.5">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-violet">
              Education &amp; Competitive Recognition
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-border bg-bg-studio/40 p-3.5 print:border-neutral-300">
                <p className="text-sm font-bold text-ink-strong">
                  IIIT Dharwad — B.Tech in CSE (2025–2029)
                </p>
                <p className="text-xs text-muted mt-0.5">
                  CGPA: 9.4 / 10 · Core CS, Algorithms, OS, Computer Networks
                </p>
              </div>
              <div className="rounded-xl border border-border bg-bg-studio/40 p-3.5 print:border-neutral-300">
                <p className="text-sm font-bold text-ink-strong">
                  Daksh Gurukul, IIT Guwahati — Minor in DS &amp; AI
                </p>
                <p className="text-xs text-muted mt-0.5">
                  Data Science, Statistical Modeling &amp; Neural Architectures
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {ACHIEVEMENTS.map((ach) => (
                <span
                  key={ach.id}
                  className="rounded-md border border-border bg-card px-2.5 py-1 font-mono text-[10px] text-ink"
                >
                  {ach.badge} — {ach.organization}
                </span>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="space-y-3">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-violet">
              Experience &amp; Technical Communities
            </h3>
            <div className="space-y-3">
              {EXPERIENCES.filter((e) => e.id !== "education-iiitdwd-iitg").map(
                (exp) => (
                  <div
                    key={exp.id}
                    className="border-l-2 border-violet/40 pl-3.5 space-y-1"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="text-sm font-bold text-ink-strong">
                        {exp.role} ·{" "}
                        <span className="font-medium text-muted">
                          {exp.organization}
                        </span>
                      </p>
                      <span className="font-mono text-[10px] text-muted">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-muted">
                      {exp.summary}
                    </p>
                  </div>
                )
              )}
            </div>
          </section>

          {/* Selected Engineering Systems */}
          <section className="space-y-3">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-violet">
              Selected Engineering Systems
            </h3>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {selectedProjects.map((proj) => (
                <div
                  key={proj.id}
                  className="rounded-xl border border-border bg-card p-3.5 space-y-1 print:border-neutral-300"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-sm font-bold text-ink-strong">
                      {proj.title}
                    </p>
                    <span className="font-mono text-[10px] text-muted">
                      {proj.category}
                    </span>
                  </div>
                  <p className="text-xs text-ink">{proj.subtitle}</p>
                  <p className="text-[11px] leading-relaxed text-muted">
                    {proj.tagline}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section className="space-y-2.5">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-violet">
              Technical Skills
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="text-xs">
                  <span className="font-semibold text-ink-strong">
                    {group.category}:{" "}
                  </span>
                  <span className="text-muted">{group.items.join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications Summary */}
          <section className="space-y-1.5 border-t border-border pt-3">
            <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-violet">
              Certifications ({CERTIFICATIONS.length})
            </h3>
            <p className="text-xs leading-relaxed text-muted">
              {CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`).join(" · ")}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
