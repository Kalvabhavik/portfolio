"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderGit2 } from "lucide-react";
import { PROFILE_CONFIG } from "@/data/portfolio";
import { useStudioTheme } from "@/lib/useStudioTheme";
import { ThemeSwitcher } from "@/components/shared/ThemeSwitcher";

interface ProjectDetailTopBarProps {
  projectTitle: string;
  repoUrl: string;
  demoUrl?: string;
}

export function ProjectDetailTopBar({
  projectTitle,
  repoUrl,
  demoUrl,
}: ProjectDetailTopBarProps) {
  const [theme, handleThemeChange] = useStudioTheme();

  return (
    <header className="no-print sticky top-0 z-40 border-b border-border bg-card-elevated/85 px-4 py-3.5 backdrop-blur-xl sm:px-8">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            aria-label="Return to Kalva Bhavik portfolio"
            className="inline-flex h-8 w-8 items-center justify-center rounded-[9px] bg-ink text-card font-mono text-[11px] font-bold"
          >
            {PROFILE_CONFIG.monogram}
          </Link>
          <Link
            href="/#work"
            className="studio-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink hover:border-border-strong"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="hidden md:inline font-mono text-[11px] text-muted">
            / {projectTitle}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ThemeSwitcher theme={theme} onChange={handleThemeChange} compact />
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="studio-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-ink hover:border-border-strong"
          >
            <FolderGit2 className="h-3.5 w-3.5" />
            <span>GitHub</span>
          </a>
          {demoUrl && (
            <a
              href={demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-lime px-3 py-1.5 font-mono text-[11px] font-bold text-lime-ink"
            >
              <span>Live</span>
              <ArrowUpRight className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </header>
  );
}
