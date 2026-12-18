"use client";

import Image from "next/image";
import { withBasePath } from "@/lib/site";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Layers,
  Smartphone,
} from "lucide-react";
import type { Project } from "@/types/portfolio";
import { ProjectDiagramSwitch } from "@/components/diagrams";

interface CaseStudyContentProps {
  project: Project;
}

export function CaseStudyContent({ project }: CaseStudyContentProps) {
  return (
    <div className="space-y-8">
      {/* Results / Verified Metrics Strip */}
      {project.results.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {project.results.map((res) => (
            <div
              key={res.label}
              className="rounded-2xl border border-border bg-bg-studio/60 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-2xl font-extrabold tracking-tight text-ink-strong">
                  {res.metric}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider ${
                    res.verified
                      ? "bg-lime/25 text-ink"
                      : "border border-border text-muted"
                  }`}
                >
                  {res.verified ? "Verified" : "Benchmark"}
                </span>
              </div>
              <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-ink">
                {res.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {res.detail}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Problem & Solution */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5 space-y-2">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-pink">
            01 · Problem
          </p>
          <p className="text-sm leading-relaxed text-ink">{project.problem}</p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5 space-y-2">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-violet">
            02 · Solution
          </p>
          <p className="text-sm leading-relaxed text-ink">{project.solution}</p>
        </div>
      </div>

      {/* Implementation Narrative */}
      <div className="rounded-2xl border border-border bg-bg-studio/45 p-5 space-y-2">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-muted">
          03 · System Implementation
        </p>
        <p className="text-sm leading-relaxed text-muted">
          {project.implementation}
        </p>
      </div>

      {/* Interactive System Architecture Diagram */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <p className="section-kicker">( SYSTEM ARCHITECTURE )</p>
          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-muted">
            <Layers className="h-3 w-3 text-violet" />
            Interactive Diagram
          </span>
        </div>
        <ProjectDiagramSwitch project={project} />
      </div>

      {/* Flutter Showcase Metadata (if applicable) */}
      {project.flutterShowcase && (
        <div className="rounded-2xl border border-violet/30 bg-violet-soft/35 p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-violet text-white">
                <Smartphone className="h-4 w-4" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-violet">
                  Flutter Cross-Platform Showcase
                </p>
                <h4 className="text-sm font-bold text-ink-strong">
                  {project.flutterShowcase.stateManagement}
                </h4>
              </div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {project.flutterShowcase.platforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-full border border-border bg-card px-2.5 py-0.5 font-mono text-[10px] font-semibold text-ink"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          <p className="text-xs sm:text-sm leading-relaxed text-ink">
            {project.flutterShowcase.highlightFeature}
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-1.5">
                SDK &amp; Packages
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.flutterShowcase.sdkPackages.map((pkg) => (
                  <span
                    key={pkg}
                    className="rounded-md border border-border bg-card px-2 py-0.5 font-mono text-[10px] text-ink"
                  >
                    {pkg}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted mb-1.5">
                Key Screens
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.flutterShowcase.screenTitles.map((title) => (
                  <span
                    key={title}
                    className="rounded-md bg-ink/8 px-2 py-0.5 font-mono text-[10px] text-ink"
                  >
                    {title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Screenshots Gallery (only when verified screenshots exist) */}
      {project.screenshots.length > 0 && (
        <div className="space-y-3">
          <p className="section-kicker">
            ( VERIFIED SCREENSHOTS · {project.screenshots.length} )
          </p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {project.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                <div className="relative aspect-[16/10] w-full bg-[#11121a]">
                  <Image
                    src={withBasePath(shot.src)}
                    alt={shot.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 92vw, 460px"
                    className="object-cover object-top"
                  />
                </div>
                {shot.caption && (
                  <figcaption className="border-t border-border px-3.5 py-2.5 font-mono text-[11px] text-muted">
                    {shot.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      )}

      {/* Engineering Decisions & Highlights */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="lg:col-span-7 space-y-3">
          <p className="section-kicker">( ENGINEERING DECISIONS )</p>
          <div className="space-y-3">
            {project.decisions.map((dec) => (
              <div
                key={dec.title}
                className="rounded-2xl border border-border bg-card p-4 space-y-1.5"
              >
                <h4 className="text-sm font-bold text-ink-strong">
                  {dec.title}
                </h4>
                <p className="font-mono text-[11px] text-violet">{dec.choice}</p>
                <p className="text-xs leading-relaxed text-muted">
                  {dec.rationale}
                </p>
                {dec.tradeoff && (
                  <p className="border-t border-border pt-1.5 text-[11px] text-muted">
                    <span className="font-mono uppercase tracking-wider text-ink">
                      Trade-off:
                    </span>{" "}
                    {dec.tradeoff}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-3">
          <p className="section-kicker">( KEY HIGHLIGHTS )</p>
          <div className="rounded-2xl border border-border bg-card p-4">
            <ul className="space-y-2.5">
              {project.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2 text-xs leading-relaxed text-ink"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Honest Caveats */}
      {project.caveats && project.caveats.length > 0 && (
        <div className="rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 space-y-2">
          <div className="flex items-center gap-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-strong">
            <AlertTriangle className="h-3.5 w-3.5 text-amber-500" />
            <span>Honest Caveats &amp; Verification Scope</span>
          </div>
          <ul className="space-y-1.5">
            {project.caveats.map((caveat) => (
              <li
                key={caveat}
                className="text-xs leading-relaxed text-muted"
              >
                • {caveat}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Full Stack Tags + Repo / Demo Links */}
      <div className="space-y-4 border-t border-border pt-5">
        <div>
          <p className="section-kicker mb-2">( TECH STACK )</p>
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-border bg-bg-studio/80 px-2.5 py-1 font-mono text-[11px] text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-card transition-transform hover:scale-[1.02]"
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>View Repository</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 text-xs font-bold text-lime-ink transition-transform hover:scale-[1.02]"
            >
              <span>Live Deployment / Release</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
