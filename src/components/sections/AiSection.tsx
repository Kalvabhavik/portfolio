"use client";

import {
  Bot,
  Crosshair,
  Rocket,
  Search,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { PROMPT_PILLARS } from "@/data/portfolio";
import type { PromptPillar } from "@/types/portfolio";

interface AiSectionProps {
  isActive?: boolean;
  activePillarIndex: number;
  onSelectPillar: (index: number) => void;
}

const PILLAR_ICON_BG: Record<PromptPillar["accentColor"], string> = {
  cyan: "bg-[#2ec5e8]/20 text-[#0e93b3] border border-[#2ec5e8]/40",
  lime: "bg-[#facc15]/25 text-[#946c00] border border-[#facc15]/50",
  pink: "bg-[#f43f8e]/20 text-[#be185d] border border-[#f43f8e]/40",
  green: "bg-[#84cc16]/20 text-[#4d7c0f] border border-[#84cc16]/40",
  violet: "bg-[#6324f2]/18 text-[#6324f2] border border-[#6324f2]/35",
  slate: "bg-ink/10 text-ink border border-border-strong",
};

function renderPillarIcon(iconKey: PromptPillar["iconKey"]) {
  switch (iconKey) {
    case "research":
      return <Search className="h-4 w-4" />;
    case "speed":
      return <Zap className="h-4 w-4" />;
    case "precision":
      return <Crosshair className="h-4 w-4" />;
    case "security":
      return <ShieldCheck className="h-4 w-4" />;
    case "deployment":
      return <Rocket className="h-4 w-4" />;
    case "agents":
      return <Bot className="h-4 w-4" />;
  }
}

export function AiSection({
  isActive = true,
  activePillarIndex,
  onSelectPillar,
}: AiSectionProps) {
  return (
    <section
      id="ai"
      aria-label="AI and systems architecture"
      className="relative w-full pointer-events-none lg:min-h-[125vh]"
    >
      <div
        className={`lg:sticky lg:top-0 flex w-full flex-col justify-between px-4 pb-24 pt-20 sm:px-8 sm:pb-24 sm:pt-24 lg:min-h-screen lg:transition-opacity lg:duration-300 ${
          isActive ? "lg:opacity-100" : "lg:opacity-0"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between">
          {/* Top-left section kicker */}
          <div>
            <p className="section-kicker">( AI &amp; SYSTEMS ARCHITECTURE )</p>
          </div>

          {/* Right-side interactive 6-pillar card */}
          <div className="my-auto flex w-full justify-end">
            <div className={`w-full max-w-md ${isActive ? "pointer-events-auto" : "pointer-events-auto lg:pointer-events-none"}`}>
              <div className="studio-card overflow-hidden rounded-2xl divide-y divide-border">
                {PROMPT_PILLARS.map((pillar, idx) => {
                  const isActive = idx === activePillarIndex;
                  return (
                    <div
                      key={pillar.id}
                      className={`relative transition-colors ${
                        isActive ? "bg-card" : "bg-card/55 hover:bg-card/85"
                      }`}
                    >
                      {isActive && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] bg-ink-strong"
                        />
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectPillar(idx)}
                        aria-expanded={isActive}
                        className="flex w-full items-center gap-3.5 px-5 py-3.5 text-left cursor-pointer"
                      >
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${PILLAR_ICON_BG[pillar.accentColor]}`}
                        >
                          {renderPillarIcon(pillar.iconKey)}
                        </span>
                        <span
                          className={`text-sm sm:text-base font-bold tracking-tight transition-colors ${
                            isActive ? "text-ink-strong" : "text-muted"
                          }`}
                        >
                          {pillar.title}
                        </span>
                      </button>

                      {isActive && (
                        <div className="px-5 pb-4 pl-[4.125rem] space-y-2.5">
                          <p className="text-xs sm:text-[13px] leading-relaxed text-muted">
                            {pillar.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {pillar.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-border bg-bg-studio/70 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-muted"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="h-4" />
        </div>
      </div>
    </section>
  );
}
