"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Layers, Smartphone, Terminal } from "lucide-react";
import { withBasePath } from "@/lib/site";
import type { Project } from "@/types/portfolio";

interface ProjectVisualFrameProps {
  project: Project;
  onOpenCaseStudy?: () => void;
  className?: string;
}

/**
 * Warm-cream rounded-bevel showcase frame matching the reference stage.
 * Displays verified project screenshots when present, or a clean, honest
 * Architecture & Spec Preview for projects without screenshot assets.
 */
export function ProjectVisualFrame({
  project,
  onOpenCaseStudy,
  className = "",
}: ProjectVisualFrameProps) {
  const [shotIdx, setShotIdx] = useState(0);
  const screenshots = project.screenshots;
  const activeShot = screenshots[shotIdx] ?? screenshots[0];

  return (
    <div
      className={`group relative flex flex-col overflow-hidden rounded-[26px] border border-border-strong bg-card p-2.5 sm:p-3.5 shadow-[var(--shadow-card)] transition-transform duration-300 ${className}`}
    >
      {/* Inner dark/studio viewport */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[18px] border border-border bg-[#11121a] text-[#f4f4f8]">
        {activeShot ? (
          <>
            <Image
              src={withBasePath(activeShot.src)}
              alt={activeShot.alt}
              fill
              sizes="(max-width: 768px) 92vw, 520px"
              className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              priority={project.indexLabel === "01"}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent p-3 sm:p-4">
              <div className="flex items-end justify-between gap-3">
                <p className="text-[11px] sm:text-xs font-medium text-white/90 line-clamp-1">
                  {activeShot.caption ?? activeShot.alt}
                </p>
                {screenshots.length > 1 && (
                  <span className="shrink-0 rounded-full bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white/80">
                    {shotIdx + 1}/{screenshots.length}
                  </span>
                )}
              </div>
            </div>
          </>
        ) : (
          <FallbackArchitecturePreview project={project} />
        )}

        {/* Quick click-through overlay CTA on hover */}
        {onOpenCaseStudy && (
          <button
            type="button"
            onClick={onOpenCaseStudy}
            aria-label={`Open ${project.title} case study`}
            className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/90 opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100 focus:opacity-100 cursor-pointer"
          >
            Inspect <ArrowRight className="h-3 w-3" />
          </button>
        )}
      </div>

      {/* Multi-screenshot selector pills when a project has >1 image */}
      {screenshots.length > 1 && (
        <div className="mt-2 flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-1.5">
            {screenshots.map((shot, idx) => (
              <button
                key={shot.src}
                type="button"
                onClick={() => setShotIdx(idx)}
                aria-label={`View screenshot ${idx + 1} for ${project.title}`}
                aria-pressed={idx === shotIdx}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  idx === shotIdx
                    ? "w-5 bg-violet"
                    : "w-2 bg-border-strong hover:bg-muted"
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Verified Capture
          </span>
        </div>
      )}
    </div>
  );
}

function FallbackArchitecturePreview({ project }: { project: Project }) {
  const isFlutter = Boolean(project.flutterShowcase);
  const topNodes = project.architecture.nodes.slice(0, 3);
  const topMetric = project.results[0];

  return (
    <div className="relative flex h-full w-full flex-col justify-between p-4 sm:p-5">
      {/* Subtle studio grid glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-25 blur-2xl"
        style={{ background: project.accentColor }}
      />

      {/* Top terminal bar */}
      <div className="relative flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-lg bg-white/10">
            {isFlutter ? (
              <Smartphone className="h-3.5 w-3.5 text-[#b6ff46]" />
            ) : (
              <Terminal className="h-3.5 w-3.5 text-[#2ec5e8]" />
            )}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/70">
            {isFlutter ? "Flutter Spec Preview" : "Architecture Preview"}
          </span>
        </div>
        <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/80">
          {project.status}
        </span>
      </div>

      {/* Center visual: Title + Nodes pipeline */}
      <div className="relative my-auto space-y-3 py-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
            {project.category}
          </p>
          <h4 className="mt-0.5 text-lg sm:text-xl font-bold tracking-tight text-white">
            {project.title}
          </h4>
          <p className="mt-0.5 text-[11px] sm:text-xs text-white/70 line-clamp-2">
            {project.subtitle}
          </p>
        </div>

        {/* Mini architecture flow pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          {topNodes.map((node) => (
            <div
              key={node.id}
              className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2"
            >
              <div className="flex items-center gap-1 font-mono text-[9px] uppercase tracking-wider text-white/55">
                <Layers className="h-2.5 w-2.5" />
                {node.layer}
              </div>
              <p className="mt-1 text-[11px] font-semibold text-white line-clamp-1">
                {node.label}
              </p>
              {node.tech && (
                <p className="font-mono text-[9px] text-[#b6ff46]/90 line-clamp-1">
                  {node.tech}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar: key metric + top stack tags */}
      <div className="relative flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5">
        <div className="flex flex-wrap gap-1.5">
          {project.stack.slice(0, 3).map((item) => (
            <span
              key={item}
              className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-[9px] text-white/85"
            >
              {item}
            </span>
          ))}
        </div>
        {topMetric && (
          <span className="font-mono text-[10px] font-semibold text-[#b6ff46]">
            {topMetric.metric} · {topMetric.label}
          </span>
        )}
      </div>
    </div>
  );
}
