"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Smartphone, X } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import type { Project, ProjectCategory } from "@/types/portfolio";
import { ProjectVisualFrame } from "@/components/shared/ProjectVisualFrame";

interface AllProjectsModalProps {
  open: boolean;
  initialCategory?: "All" | ProjectCategory;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & LLM",
  "Systems & Security",
  "Full-Stack",
  "Mobile & Flutter",
];

export function AllProjectsModal({
  open,
  initialCategory = "All",
  onClose,
  onSelectProject,
}: AllProjectsModalProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProjectCategory
  >(initialCategory);

  if (!open) return null;

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="All engineering projects"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-bg-sky/75 p-3 sm:p-6 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className="studio-card relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border bg-card-elevated px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <p className="section-kicker">( ARCHIVE · {PROJECTS.length} SYSTEMS )</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-strong">
              All Projects &amp; Flutter Engineering
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close all projects modal"
            className="studio-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:border-border-strong cursor-pointer"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3 sm:px-8">
          <div className="flex flex-wrap items-center gap-1.5">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              const count =
                cat === "All"
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-ink text-card"
                      : "border border-border bg-card text-muted hover:text-ink"
                  }`}
                >
                  {cat === "Mobile & Flutter" && (
                    <Smartphone className="h-3 w-3" />
                  )}
                  <span>{cat}</span>
                  <span className="opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Showing {filtered.length} of {PROJECTS.length}
          </span>
        </div>

        {/* Grid */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((project) => (
              <article
                key={project.id}
                className="flex flex-col justify-between rounded-3xl border border-border bg-card p-4 sm:p-5 space-y-4 transition-colors hover:border-border-strong"
              >
                <div className="space-y-4">
                  <ProjectVisualFrame
                    project={project}
                    onOpenCaseStudy={() => onSelectProject(project)}
                  />

                  <div className="space-y-1.5 px-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
                      <span className="font-bold text-violet">
                        {project.indexLabel} · {project.category}
                      </span>
                      <span className="text-muted">{project.status}</span>
                    </div>
                    <h3 className="text-xl font-extrabold tracking-tight text-ink-strong">
                      {project.title}
                    </h3>
                    <p className="text-xs font-medium text-ink">
                      {project.subtitle}
                    </p>
                    <p className="text-xs leading-relaxed text-muted line-clamp-2">
                      {project.tagline}
                    </p>
                  </div>

                  {project.flutterShowcase && (
                    <div className="mx-1 rounded-xl border border-violet/30 bg-violet-soft/35 px-3 py-2 font-mono text-[10px] text-ink">
                      <span className="font-semibold text-violet">
                        Flutter:
                      </span>{" "}
                      {project.flutterShowcase.platforms.join(" · ")} ·{" "}
                      {project.flutterShowcase.stateManagement}
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 px-1">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-bg-studio/70 px-2 py-0.5 font-mono text-[10px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-card cursor-pointer"
                    >
                      <span>Case Study</span>
                      <ArrowRight className="h-3 w-3" />
                    </button>
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Open dedicated page for ${project.title}`}
                      className="studio-pill inline-flex h-7 w-7 items-center justify-center rounded-full text-ink hover:border-border-strong"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
