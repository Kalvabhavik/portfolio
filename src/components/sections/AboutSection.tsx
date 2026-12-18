"use client";

import { Award, FileText, MoveHorizontal } from "lucide-react";
import { PROFILE_CONFIG } from "@/data/portfolio";

interface AboutSectionProps {
  isActive?: boolean;
  onOpenResume: () => void;
  onOpenCredentials: () => void;
}

export function AboutSection({
  isActive = true,
  onOpenResume,
  onOpenCredentials,
}: AboutSectionProps) {
  return (
    <section
      id="about"
      aria-label="About and expertise"
      className="relative w-full pointer-events-none lg:min-h-[125vh]"
    >
      <div
        className={`lg:sticky lg:top-0 flex w-full items-center px-4 pb-24 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:min-h-screen lg:transition-opacity lg:duration-300 ${
          isActive ? "lg:opacity-100" : "lg:opacity-0"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-8 lg:flex-row lg:items-center">
          {/* Left side: Open over 3D Desk with bottom-left drag hint */}
          <div className="flex min-h-[260px] flex-col justify-end lg:min-h-[66vh] lg:w-[50%]">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/60 bg-surface-pill/75 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-muted backdrop-blur-md">
              <MoveHorizontal className="h-3.5 w-3.5 text-violet" />
              <span>Drag to Rotate · Double-Click to Reset</span>
            </div>
          </div>

          {/* Right side: Editorial About Column */}
          <div className={isActive ? "pointer-events-auto lg:w-[46%] xl:w-[44%]" : "pointer-events-auto lg:pointer-events-none lg:w-[46%] xl:w-[44%]"}>
            <div className="rounded-3xl border border-border/70 bg-card-elevated/85 p-6 shadow-[var(--shadow-card)] backdrop-blur-md lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:backdrop-blur-none space-y-6">
              <div className="space-y-3">
                <p className="section-kicker">( ABOUT )</p>
                <h2 className="text-2xl font-extrabold tracking-[-0.03em] text-ink-strong leading-[1.12] sm:text-4xl">
                  {PROFILE_CONFIG.aboutHeadline}
                </h2>
                <p className="text-sm sm:text-[15px] leading-relaxed text-muted">
                  {PROFILE_CONFIG.aboutBio}
                </p>
              </div>

              {/* 2x2 Stat Grid */}
              <div className="grid grid-cols-2 gap-x-6 gap-y-5 pt-2">
                {PROFILE_CONFIG.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border-t border-border pt-3"
                  >
                    <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-strong">
                      {stat.value}
                    </p>
                    <p className="mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                      {stat.label}
                    </p>
                    {stat.sublabel && (
                      <p className="mt-0.5 font-mono text-[10px] text-muted">
                        {stat.sublabel}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {/* Quick Resume & Credentials triggers */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-card shadow-[var(--shadow-pill)] transition-transform hover:scale-[1.02] cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenCredentials}
                  className="studio-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-border-strong cursor-pointer"
                >
                  <Award className="h-3.5 w-3.5 text-violet" />
                  <span>10 Credentials →</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
