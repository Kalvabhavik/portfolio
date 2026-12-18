"use client";

import { Cpu, Layers, Server, Terminal, X } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";

interface SkillsModalProps {
  open: boolean;
  onClose: () => void;
}

const GROUP_ICONS: Record<string, React.ReactNode> = {
  "ai-ml": <Cpu className="h-4 w-4 text-violet" />,
  languages: <Terminal className="h-4 w-4 text-cyan" />,
  "application-engineering": <Layers className="h-4 w-4 text-pink" />,
  "infrastructure-systems": <Server className="h-4 w-4 text-ink" />,
};

export function SkillsModal({ open, onClose }: SkillsModalProps) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Technical Expertise Matrix"
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-bg-sky/75 p-3 sm:p-6 backdrop-blur-xl"
      onClick={onClose}
    >
      <div
        className="studio-card relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-border bg-card-elevated px-5 py-4 sm:px-8 sm:py-5">
          <div>
            <p className="section-kicker">( TECHNICAL EXPERTISE )</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-ink-strong">
              Full Skill Matrix
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close skill matrix"
            className="studio-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink hover:border-border-strong cursor-pointer"
          >
            <span>Close</span>
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="overflow-y-auto px-5 py-6 sm:px-8">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {SKILL_GROUPS.map((group) => (
              <section
                key={group.id}
                className="rounded-2xl border border-border bg-card p-5 space-y-4"
              >
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-border bg-bg-studio/80">
                      {GROUP_ICONS[group.id] ?? (
                        <Terminal className="h-4 w-4 text-violet" />
                      )}
                    </span>
                    <h3 className="text-base font-bold text-ink-strong">
                      {group.category}
                    </h3>
                  </div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted">
                    {group.items.length} Tools
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-border bg-bg-studio/60 px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
