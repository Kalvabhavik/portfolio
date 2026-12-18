"use client";

import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Smartphone,
} from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";
import { ProjectVisualFrame } from "@/components/shared/ProjectVisualFrame";

interface WorkSectionProps {
  isActive?: boolean;
  activeWorkIndex: number;
  onSelectWork: (index: number) => void;
  onOpenCaseStudy: (project: Project) => void;
  onOpenAllProjects: (initialCategory?: "All" | "Mobile & Flutter") => void;
}

export function WorkSection({
  isActive = true,
  activeWorkIndex,
  onSelectWork,
  onOpenCaseStudy,
  onOpenAllProjects,
}: WorkSectionProps) {
  const interactiveClass = isActive
    ? "pointer-events-auto"
    : "pointer-events-auto lg:pointer-events-none";
  const safeIndex =
    ((activeWorkIndex % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
  const project = PROJECTS[safeIndex];

  const handlePrev = () => {
    onSelectWork((safeIndex - 1 + PROJECTS.length) % PROJECTS.length);
  };

  const handleNext = () => {
    onSelectWork((safeIndex + 1) % PROJECTS.length);
  };

  return (
    <section
      id="work"
      aria-label="Selected work"
      className="relative w-full pointer-events-none lg:min-h-[560vh]"
    >
      <div
        className={`lg:sticky lg:top-0 flex w-full flex-col justify-between px-4 pb-24 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:min-h-screen lg:transition-opacity lg:duration-300 ${
          isActive ? "lg:opacity-100" : "lg:opacity-0"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between gap-4">
          {/* Top header row */}
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="section-kicker">( SELECTED WORK )</p>
              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-ink-strong">
                Things I&apos;ve shipped.
              </h2>
            </div>

            <div className={`${interactiveClass} flex flex-wrap items-center gap-2`}>
              <button
                type="button"
                onClick={() => onOpenAllProjects("All")}
                className="studio-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink hover:border-border-strong cursor-pointer"
              >
                <span>All projects</span>
                <ArrowRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => onOpenAllProjects("Mobile & Flutter")}
                className="studio-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink hover:border-violet hover:text-violet cursor-pointer"
              >
                <Smartphone className="h-3 w-3 text-violet" />
                <span>Flutter &amp; Mobile</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </div>
          </div>

          {/* Center Showcase Grid: Left open for 3D avatar, Center frame, Right metadata */}
          <div className="my-auto grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            {/* Left space reserved for 3D gesturing Kalva */}
            <div className="hidden lg:block lg:col-span-3" aria-hidden="true" />

            {/* Center: Warm-cream rounded-bevel showcase frame */}
            <div key={`frame-${project.id}`} className={`${interactiveClass} lg:col-span-5 animate-work-slide`}>
              <ProjectVisualFrame
                project={project}
                onOpenCaseStudy={() => onOpenCaseStudy(project)}
              />
            </div>

            {/* Right: Counter, tags, title, summary, Case Study CTA, diamond pagination */}
            <div key={`meta-${project.id}`} className={`${interactiveClass} lg:col-span-4 space-y-4 rounded-2xl border border-border/70 bg-card-elevated/80 p-5 backdrop-blur-md lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none animate-work-slide`}>
              <div className="flex items-baseline justify-between">
                <div className="flex items-baseline gap-2 font-mono">
                  <span className="text-3xl sm:text-4xl font-extrabold tracking-tight text-ink-strong">
                    {project.indexLabel}
                  </span>
                  <span className="text-xs text-muted">
                    / {String(PROJECTS.length).padStart(2, "0")}
                  </span>
                  <span className="hidden lg:inline-block ml-2 text-[10px] uppercase tracking-[0.12em] text-muted-soft">
                    · Scroll to cycle
                  </span>
                </div>

                {/* Prev / Next arrows */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="studio-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-ink hover:border-border-strong cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="studio-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-ink hover:border-border-strong cursor-pointer"
                  >
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Category + tags */}
              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                <span className="rounded-md bg-violet-soft px-2 py-0.5 font-semibold text-violet">
                  {project.category}
                </span>
                {project.tags.slice(0, 3).map((tag) => (
                  <span key={tag} className="inline-flex items-center gap-1.5">
                    <span>·</span>
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              {/* Title + concise summary */}
              <div className="space-y-1.5">
                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-ink-strong">
                  {project.title}
                </h3>
                <p className="text-xs font-medium text-ink">
                  {project.subtitle}
                </p>
                <p className="text-xs sm:text-[13px] leading-relaxed text-muted line-clamp-3">
                  {project.tagline}
                </p>
              </div>

              {/* Case Study + Dedicated Page */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project)}
                  className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-card shadow-[var(--shadow-pill)] transition-transform hover:scale-[1.02] cursor-pointer"
                >
                  <span>Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <Link
                  href={`/projects/${project.slug}`}
                  className="studio-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 font-mono text-[11px] font-medium text-ink hover:border-border-strong"
                >
                  <span>Full Page</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Diamond pagination dots */}
              <div className="flex flex-wrap items-center gap-2 pt-2">
                {PROJECTS.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectWork(idx)}
                      aria-label={`Select project ${item.indexLabel}: ${item.title}`}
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

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onOpenAllProjects("All")}
                  className="inline-flex items-center gap-1.5 border-b border-ink pb-0.5 font-mono text-[11px] font-medium text-ink-strong hover:border-violet hover:text-violet transition-colors cursor-pointer"
                >
                  <span>All projects ({PROJECTS.length})</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="h-2" />
        </div>
      </div>
    </section>
  );
}
