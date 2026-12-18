"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ExternalLink,
  Trophy,
} from "lucide-react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EXPERIENCES,
} from "@/data/portfolio";
import type { Certification, ExperienceMarkerColor } from "@/types/portfolio";

type PathTab = "timeline" | "icpc" | "certifications";

interface PathSectionProps {
  isActive?: boolean;
  activePathIndex: number;
  onSelectPathIndex: (index: number) => void;
  onSelectCertification: (cert: Certification) => void;
}

const MARKER_BADGE: Record<ExperienceMarkerColor, string> = {
  cyan: "bg-[#2ec5e8]",
  violet: "bg-[#6324f2]",
  pink: "bg-[#f43f8e]",
  lime: "bg-[#84cc16]",
};

export function PathSection({
  isActive = true,
  activePathIndex,
  onSelectPathIndex,
  onSelectCertification,
}: PathSectionProps) {
  const interactiveClass = isActive
    ? "pointer-events-auto"
    : "pointer-events-auto lg:pointer-events-none";
  const [activeTab, setActiveTab] = useState<PathTab>("timeline");
  const safeIndex =
    ((activePathIndex % EXPERIENCES.length) + EXPERIENCES.length) %
    EXPERIENCES.length;
  const activeExp = EXPERIENCES[safeIndex];

  const handlePrev = () => {
    onSelectPathIndex(
      (safeIndex - 1 + EXPERIENCES.length) % EXPERIENCES.length
    );
  };

  const handleNext = () => {
    onSelectPathIndex((safeIndex + 1) % EXPERIENCES.length);
  };

  return (
    <section
      id="path"
      aria-label="The Path and Credentials"
      className="relative w-full pointer-events-none lg:min-h-[220vh]"
    >
      <div
        className={`lg:sticky lg:top-0 flex w-full flex-col justify-between px-4 pb-24 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:min-h-screen lg:transition-opacity lg:duration-300 ${
          isActive ? "lg:opacity-100" : "lg:opacity-0"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-4">
          {/* Top-left header + Segmented Switcher */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="section-kicker">( THE PATH )</p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-ink-strong">
                Where I&apos;ve been.
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Path view switcher"
              className={`${interactiveClass} studio-pill inline-flex flex-wrap items-center gap-1 rounded-full p-1`}
            >
              {(
                [
                  { id: "timeline", label: "Timeline & Experience" },
                  { id: "icpc", label: "ICPC & Achievements" },
                  { id: "certifications", label: "10 Certifications" },
                ] as const
              ).map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.08em] transition-all cursor-pointer ${
                      isSelected
                        ? "bg-ink text-card shadow-xs"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mode 1: Timeline & Experience (Right-side card over walking 3D avatar & beacons) */}
          {activeTab === "timeline" && (
            <div className="my-auto flex w-full flex-col items-end justify-center">
              <div
                key={activeExp.id}
                className={`${interactiveClass} studio-card w-full max-w-md rounded-2xl p-5 sm:p-6 space-y-4 animate-panel-fade`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono text-[11px] text-muted">
                    <span
                      className={`h-2.5 w-2.5 rotate-45 ${MARKER_BADGE[activeExp.markerColor]}`}
                    />
                    <span className="font-semibold text-ink-strong">
                      {activeExp.indexLabel}
                    </span>
                    <span>/ {String(EXPERIENCES.length).padStart(2, "0")}</span>
                    <span className="rounded-md border border-border bg-bg-studio/70 px-1.5 py-0.5 text-[9px] uppercase tracking-wider">
                      {activeExp.type}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous milestone"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-bg-studio/60 text-ink hover:border-border-strong cursor-pointer"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next milestone"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-bg-studio/60 text-ink hover:border-border-strong cursor-pointer"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink-strong">
                    {activeExp.role}
                  </h3>
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.12em] text-violet">
                    {activeExp.organization} · {activeExp.period}
                  </p>
                  <p className="font-mono text-[10px] text-muted">
                    {activeExp.location}
                  </p>
                </div>

                <p className="text-xs sm:text-[13px] leading-relaxed text-muted">
                  {activeExp.summary}
                </p>

                <ul className="space-y-1.5">
                  {activeExp.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-2 text-xs text-ink"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
                  <div className="flex flex-wrap gap-1.5">
                    {activeExp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-border bg-bg-studio/70 px-2 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Milestone dot selector */}
                <div className="flex items-center justify-between pt-1">
                  <div className="flex items-center gap-2">
                    {EXPERIENCES.map((exp, idx) => {
                      const isActive = idx === safeIndex;
                      return (
                        <button
                          key={exp.id}
                          type="button"
                          onClick={() => onSelectPathIndex(idx)}
                          aria-label={`Jump to milestone ${exp.indexLabel}: ${exp.role}`}
                          aria-pressed={isActive}
                          className="p-0.5 cursor-pointer"
                        >
                          <span
                            className={`block h-2 w-2 rotate-45 transition-all ${
                              isActive
                                ? "scale-110 bg-violet ring-2 ring-violet/30"
                                : "border border-muted-soft hover:border-ink"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    Scroll or click beacons
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Mode 2: ICPC & Achievements */}
          {activeTab === "icpc" && (
            <div className={`${interactiveClass} my-auto grid grid-cols-1 gap-4 lg:grid-cols-12`}>
              {/* Featured ICPC Regionalist 2026 Showcase Card */}
              {ACHIEVEMENTS.slice(0, 1).map((icpc) => (
                <div
                  key={icpc.id}
                  className="studio-card relative overflow-hidden rounded-3xl p-6 sm:p-7 lg:col-span-5 flex flex-col justify-between space-y-5"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-violet/15 blur-2xl"
                  />
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-violet/35 bg-violet-soft px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-violet">
                        <Trophy className="h-3.5 w-3.5" />
                        {icpc.badge}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {icpc.year}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-strong">
                      {icpc.title}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      {icpc.organization}
                    </p>
                    <p className="text-sm leading-relaxed text-muted">
                      {icpc.description}
                    </p>
                  </div>

                  <ul className="space-y-2 border-t border-border pt-4">
                    {icpc.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-ink"
                      >
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}

              {/* Remaining Achievements Grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7 lg:grid-cols-1">
                {ACHIEVEMENTS.slice(1).map((item) => (
                  <div
                    key={item.id}
                    className="studio-card rounded-2xl p-5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full border border-border bg-bg-studio/80 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-ink">
                        {item.badge}
                      </span>
                      <span className="font-mono text-[11px] text-muted">
                        {item.organization} · {item.year}
                      </span>
                    </div>
                    <h4 className="text-base sm:text-lg font-bold tracking-tight text-ink-strong">
                      {item.title}
                    </h4>
                    <p className="text-xs sm:text-[13px] leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Mode 3: 10 Certifications Gallery */}
          {activeTab === "certifications" && (
            <div className={`${interactiveClass} my-auto`}>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {CERTIFICATIONS.map((cert) => (
                  <button
                    key={cert.id}
                    type="button"
                    onClick={() => onSelectCertification(cert)}
                    className="studio-card group flex flex-col justify-between rounded-2xl p-4 text-left transition-all hover:border-violet hover:-translate-y-0.5 cursor-pointer"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold text-violet">
                          {cert.indexLabel}
                        </span>
                        <Award className="h-3.5 w-3.5 text-muted group-hover:text-violet transition-colors" />
                      </div>
                      <h3 className="text-sm font-bold leading-snug text-ink-strong">
                        {cert.title}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
                        {cert.issuer}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-border pt-2.5">
                      <span className="font-mono text-[9px] uppercase tracking-wider text-muted">
                        {cert.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ink group-hover:text-violet">
                        Inspect <ExternalLink className="h-2.5 w-2.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div aria-hidden="true" className="h-2" />
        </div>
      </div>
    </section>
  );
}
