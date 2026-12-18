"use client";

import Link from "next/link";
import { ArrowUpRight, FolderGit2, X } from "lucide-react";
import type { Project } from "@/types/portfolio";
import { CaseStudyContent } from "@/components/shared/CaseStudyContent";

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} engineering case study`}
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-bg-sky/75 p-3 sm:p-6 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className="studio-card relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border bg-card-elevated px-5 py-4 sm:px-8 sm:py-5">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em]">
              <span className="font-bold text-violet">
                {project.indexLabel}
              </span>
              <span className="text-muted-soft">·</span>
              <span className="rounded-full bg-violet-soft px-2.5 py-0.5 font-semibold text-violet">
                {project.category}
              </span>
              <span className="rounded-full border border-border px-2.5 py-0.5 text-muted">
                {project.status}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-strong">
              {project.title}
            </h2>
            <p className="text-xs sm:text-sm font-medium text-muted">
              {project.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="studio-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-ink hover:border-border-strong"
            >
              <FolderGit2 className="h-3.5 w-3.5" />
              <span>GitHub</span>
            </a>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-lime px-3 py-1.5 font-mono text-[11px] font-bold text-lime-ink"
              >
                <span>Live</span>
                <ArrowUpRight className="h-3 w-3" />
              </a>
            )}

            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 font-mono text-[11px] font-semibold text-card hover:opacity-90"
            >
              <span>Open Dedicated Page</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="studio-pill inline-flex h-8 w-8 items-center justify-center rounded-full text-ink hover:border-border-strong cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          <p className="mb-6 text-sm sm:text-base leading-relaxed text-ink">
            {project.tagline}
          </p>
          <CaseStudyContent project={project} />
        </div>
      </div>
    </div>
  );
}
