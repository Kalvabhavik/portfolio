"use client";

import { ArrowRight, BrainCircuit, Code2, Smartphone } from "lucide-react";
import { CRAFTS } from "@/data/portfolio";
import type { CraftItem } from "@/types/portfolio";

interface CraftSectionProps {
  isActive?: boolean;
  activeCraftIndex: number;
  onSelectCraft: (index: number) => void;
  onOpenSkillMatrix: () => void;
}

const ACCENT_ICON_BG: Record<CraftItem["accentColor"], string> = {
  violet: "bg-[#6324f2] text-white",
  lime: "bg-[#b6ff46] text-[#111115]",
  pink: "bg-[#f43f8e] text-white",
};

function renderCraftIcon(iconKey: CraftItem["iconKey"]) {
  switch (iconKey) {
    case "ai":
      return <BrainCircuit className="h-4 w-4" />;
    case "mobile":
      return <Smartphone className="h-4 w-4" />;
    case "code":
      return <Code2 className="h-4 w-4" />;
  }
}

export function CraftSection({
  isActive = true,
  activeCraftIndex,
  onSelectCraft,
  onOpenSkillMatrix,
}: CraftSectionProps) {
  return (
    <section
      id="craft"
      aria-label="Core craft"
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
            <p className="section-kicker">( WHAT I DO )</p>
          </div>

          {/* Right-side warm-cream accordion card */}
          <div className="my-auto flex w-full justify-end">
            <div className={`w-full max-w-md space-y-3 ${isActive ? "pointer-events-auto" : "pointer-events-auto lg:pointer-events-none"}`}>
              <div className="studio-card overflow-hidden rounded-2xl divide-y divide-border">
                {CRAFTS.map((craft, idx) => {
                  const isActive = idx === activeCraftIndex;
                  return (
                    <div
                      key={craft.id}
                      className={`relative transition-colors ${
                        isActive ? "bg-card" : "bg-card/55 hover:bg-card/85"
                      }`}
                    >
                      {/* Top hairline accent on active item */}
                      {isActive && (
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px] bg-ink-strong"
                        />
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectCraft(idx)}
                        aria-expanded={isActive}
                        className="flex w-full items-center gap-3.5 px-5 py-4 text-left cursor-pointer"
                      >
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg shadow-xs ${ACCENT_ICON_BG[craft.accentColor]}`}
                        >
                          {renderCraftIcon(craft.iconKey)}
                        </span>
                        <span
                          className={`text-base sm:text-lg font-bold tracking-tight transition-colors ${
                            isActive ? "text-ink-strong" : "text-muted"
                          }`}
                        >
                          {craft.title}
                        </span>
                      </button>

                      {isActive && (
                        <div className="px-5 pb-5 pl-[4.125rem] space-y-3">
                          <p className="text-xs sm:text-[13px] leading-relaxed text-muted">
                            {craft.description}
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {craft.tags.map((tag) => (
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

              {/* Full Technical Matrix trigger */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onOpenSkillMatrix}
                  className="studio-pill inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink transition-all hover:border-violet hover:text-violet cursor-pointer"
                >
                  <span>Full Technical Matrix</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div aria-hidden="true" className="h-4" />
        </div>
      </div>
    </section>
  );
}
