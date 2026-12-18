"use client";

import { useEffect } from "react";
import {
  ArrowUpRight,
  Award,
  Code2,
  FileText,
  FolderGit2,
  Layers,
  Mail,
  X,
} from "lucide-react";
import { PROFILE_CONFIG, PROJECTS, SECTIONS } from "@/data/portfolio";
import type { SectionId, ThemeMode } from "@/types/portfolio";
import { ThemeSwitcher } from "@/components/shared/ThemeSwitcher";

interface TopChromeProps {
  activeSection: SectionId;
  theme: ThemeMode;
  menuOpen: boolean;
  onMenuOpenChange: (open: boolean) => void;
  onThemeChange: (theme: ThemeMode) => void;
  onNavigateSection: (sectionId: SectionId) => void;
  onOpenAllProjects: (initialCategory?: "All" | "Mobile & Flutter") => void;
  onOpenCredentials: () => void;
  onOpenSkills: () => void;
  onOpenResume: () => void;
}

export function TopChrome({
  activeSection,
  theme,
  menuOpen,
  onMenuOpenChange,
  onThemeChange,
  onNavigateSection,
  onOpenAllProjects,
  onOpenCredentials,
  onOpenSkills,
  onOpenResume,
}: TopChromeProps) {
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onMenuOpenChange(false);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen, onMenuOpenChange]);

  return (
    <>
      <header className="no-print pointer-events-none fixed inset-x-0 top-0 z-40 px-4 pt-3.5 sm:px-6 sm:pt-4">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3">
          {/* Left: Dark rounded-square KB monogram button */}
          <button
            type="button"
            onClick={() => onNavigateSection("hero")}
            aria-label="Scroll to top (Hero)"
            className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink text-card font-mono text-xs font-bold tracking-wider shadow-[var(--shadow-pill)] transition-transform hover:scale-105 active:scale-95 cursor-pointer"
          >
            {PROFILE_CONFIG.monogram}
          </button>

          {/* Center: Name + subtle ICPC Regionalist 2026 badge */}
          <div className="pointer-events-auto flex items-center gap-2 rounded-full border border-border/70 bg-surface-pill/85 px-3 py-1 shadow-[var(--shadow-pill)] backdrop-blur-md">
            <button
              type="button"
              onClick={() => onNavigateSection("hero")}
              className="text-xs sm:text-[13px] font-semibold tracking-tight text-ink-strong hover:text-violet transition-colors cursor-pointer"
            >
              {PROFILE_CONFIG.fullName}
            </button>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block h-3 w-[1px] bg-border-strong"
            />
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.11em] text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-violet" />
              ICPC Regionalist 2026
            </span>
          </div>

          {/* Right: MENU = pill button */}
          <button
            type="button"
            onClick={() => onMenuOpenChange(true)}
            aria-expanded={menuOpen}
            aria-controls="studio-menu-overlay"
            className="pointer-events-auto studio-pill inline-flex items-center gap-2.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-ink transition-all hover:border-border-strong hover:scale-[1.02] cursor-pointer"
          >
            <span>MENU</span>
            <span aria-hidden="true" className="flex flex-col gap-[3px]">
              <span className="block h-[1.5px] w-3.5 bg-ink" />
              <span className="block h-[1.5px] w-3.5 bg-ink" />
            </span>
          </button>
        </div>
      </header>

      {/* Studio Menu Overlay */}
      {menuOpen && (
        <div
          id="studio-menu-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Studio navigation menu"
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-bg-sky/75 p-4 sm:p-8 backdrop-blur-xl"
          onClick={() => onMenuOpenChange(false)}
        >
          <div
            className="studio-card relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-y-auto rounded-3xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Menu Header */}
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-ink text-card font-mono text-xs font-bold">
                  {PROFILE_CONFIG.monogram}
                </span>
                <div>
                  <p className="text-sm font-bold text-ink-strong">
                    {PROFILE_CONFIG.fullName}
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    Studio Index · ICPC Regionalist 2026
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onMenuOpenChange(false)}
                aria-label="Close menu"
                className="studio-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:border-border-strong cursor-pointer"
              >
                <span>Close</span>
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Menu Grid */}
            <div className="grid grid-cols-1 gap-8 py-6 md:grid-cols-12">
              {/* Left: 7 Chapters */}
              <div className="md:col-span-7 space-y-2">
                <p className="section-kicker mb-3">( 01 — 07 CHAPTERS )</p>
                <nav aria-label="Portfolio chapters" className="space-y-1.5">
                  {SECTIONS.map((sec) => {
                    const isActive = sec.id === activeSection;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => {
                          onMenuOpenChange(false);
                          onNavigateSection(sec.id);
                        }}
                        className={`group flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all cursor-pointer ${
                          isActive
                            ? "border-violet bg-violet-soft/60 text-ink-strong"
                            : "border-transparent hover:border-border hover:bg-surface-hover text-ink"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            aria-hidden="true"
                            className={`h-2 w-2 rotate-45 transition-colors ${
                              isActive
                                ? "bg-violet"
                                : "border border-muted-soft group-hover:border-ink"
                            }`}
                          />
                          <span className="font-mono text-[11px] text-muted">
                            {sec.index}
                          </span>
                          <span className="text-base sm:text-lg font-bold tracking-tight">
                            {sec.label}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] text-muted">
                          {sec.timestamp}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* Right: Quick Views & External Links */}
              <div className="md:col-span-5 flex flex-col justify-between gap-6">
                <div className="space-y-2.5">
                  <p className="section-kicker mb-3">( STUDIO DRAWERS )</p>

                  <button
                    type="button"
                    onClick={() => {
                      onMenuOpenChange(false);
                      onOpenAllProjects("All");
                    }}
                    className="flex w-full items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 text-left transition-colors hover:border-violet cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                      <Layers className="h-4 w-4 text-violet" />
                      All Projects &amp; Flutter
                    </span>
                    <span className="rounded-full bg-violet-soft px-2 py-0.5 font-mono text-[10px] font-semibold text-violet">
                      {PROJECTS.length}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onMenuOpenChange(false);
                      onOpenCredentials();
                    }}
                    className="flex w-full items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 text-left transition-colors hover:border-violet cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                      <Award className="h-4 w-4 text-cyan" />
                      10 Credentials
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Verify →
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onMenuOpenChange(false);
                      onOpenSkills();
                    }}
                    className="flex w-full items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 text-left transition-colors hover:border-violet cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                      <Code2 className="h-4 w-4 text-pink" />
                      Technical Expertise
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Matrix →
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onMenuOpenChange(false);
                      onOpenResume();
                    }}
                    className="flex w-full items-center justify-between rounded-2xl border border-border bg-card px-4 py-3 text-left transition-colors hover:border-violet cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 text-sm font-semibold text-ink">
                      <FileText className="h-4 w-4 text-ink" />
                      Resume
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                      Print / View →
                    </span>
                  </button>
                </div>

                <div className="space-y-2.5">
                  <p className="section-kicker">( CONNECT )</p>
                  <div className="grid grid-cols-2 gap-2">
                    <a
                      href={PROFILE_CONFIG.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-border-strong"
                    >
                      <span className="flex items-center gap-1.5">
                        <FolderGit2 className="h-3.5 w-3.5" /> GitHub
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    </a>
                    <a
                      href={PROFILE_CONFIG.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs font-semibold text-ink hover:border-border-strong"
                    >
                      <span>LinkedIn</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                    </a>
                  </div>
                  <a
                    href={`mailto:${PROFILE_CONFIG.email}`}
                    className="flex items-center justify-between rounded-xl border border-border bg-card px-3.5 py-2.5 text-xs font-mono text-muted hover:border-border-strong hover:text-ink"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <Mail className="h-3.5 w-3.5 shrink-0 text-violet" />
                      {PROFILE_CONFIG.email}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </div>

            {/* Menu Footer: Theme Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-muted">
                {PROFILE_CONFIG.location}
              </span>
              <ThemeSwitcher theme={theme} onChange={onThemeChange} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
