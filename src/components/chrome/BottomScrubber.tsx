"use client";

import { memo, useEffect, useRef } from "react";
import { SECTIONS } from "@/data/portfolio";
import type { SectionId, ThemeMode } from "@/types/portfolio";
import { ThemeSwitcher } from "@/components/shared/ThemeSwitcher";

interface BottomScrubberProps {
  activeSection: SectionId;
  globalProgress?: number; // initial / fallback 0..1
  theme: ThemeMode;
  onThemeChange: (theme: ThemeMode) => void;
  onNavigateSection: (sectionId: SectionId) => void;
  onScrubProgress?: (progress: number) => void;
}

const SECTION_SHORT_LABELS: Record<SectionId, string> = {
  hero: "HERO",
  about: "ABOUT",
  craft: "CRAFT",
  ai: "AI",
  work: "WORK",
  path: "PATH",
  contact: "CONTACT",
};

// Evenly spaced along the scrubber track (matching reference video spacing)
const MARKER_POSITIONS = [0.02, 0.16, 0.3, 0.44, 0.6, 0.78, 0.96];

function formatTimecode(progress: number): string {
  // Maps 0..1 smoothly to 00:00:00 .. 01:02:00 (62 seconds studio reel)
  const clamped = Math.max(0, Math.min(1, progress));
  const totalFrames = Math.round(clamped * 62 * 30);
  const totalSeconds = Math.floor(totalFrames / 30);
  const frames = totalFrames % 30;
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const mm = String(minutes).padStart(2, "0");
  const ss = String(seconds).padStart(2, "0");
  const ff = String(frames).padStart(2, "0");
  return `${mm}:${ss}:${ff}`;
}

export const BottomScrubber = memo(function BottomScrubber({
  activeSection,
  globalProgress = 0,
  theme,
  onThemeChange,
  onNavigateSection,
  onScrubProgress,
}: BottomScrubberProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const timecodeRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const playheadRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const activeMeta =
    SECTIONS.find((s) => s.id === activeSection) ?? SECTIONS[0];
  const clampedProgress = Math.max(0, Math.min(1, globalProgress));
  const playheadPct = (0.02 + clampedProgress * 0.94) * 100;

  // Update timecode & scrubber bar directly in DOM on rAF scroll (zero React re-renders)
  useEffect(() => {
    let rafId = 0;

    const syncScrubber = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const progress = Math.max(0, Math.min(1, window.scrollY / maxScroll));
      const pct = (0.02 + progress * 0.94) * 100;

      if (timecodeRef.current) {
        timecodeRef.current.textContent = formatTimecode(progress);
      }
      if (fillRef.current) {
        fillRef.current.style.width = `${pct}%`;
      }
      if (playheadRef.current) {
        playheadRef.current.style.left = `${pct}%`;
      }
      if (trackRef.current) {
        trackRef.current.setAttribute(
          "aria-valuenow",
          String(Math.round(progress * 100))
        );
      }
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(syncScrubber);
      }
    };

    syncScrubber();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const handleTrackPointer = (clientX: number) => {
    if (!trackRef.current || !onScrubProgress) return;
    const rect = trackRef.current.getBoundingClientRect();
    if (rect.width <= 0) return;
    const raw = (clientX - rect.left) / rect.width;
    const normalized = Math.max(0, Math.min(1, (raw - 0.02) / 0.94));
    onScrubProgress(normalized);
  };

  return (
    <footer className="no-print pointer-events-none fixed inset-x-0 bottom-0 z-40 px-3 pb-3 sm:px-6 sm:pb-4">
      <div className="pointer-events-auto mx-auto flex max-w-[1440px] items-center justify-between gap-3 rounded-2xl border border-border/70 bg-surface-pill/80 px-3 py-2 shadow-[var(--shadow-pill)] backdrop-blur-md sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-0 sm:shadow-none sm:backdrop-blur-none">
        {/* Left: Timecode + Active Chapter Label */}
        <div className="flex shrink-0 flex-col leading-none">
          <span
            ref={timecodeRef}
            className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.06em] text-ink-strong tabular-nums"
          >
            {formatTimecode(clampedProgress)}
          </span>
          <span className="mt-0.5 font-mono text-[9px] sm:text-[10px] uppercase tracking-[0.14em] text-muted">
            {activeMeta.index} {SECTION_SHORT_LABELS[activeMeta.id]}
          </span>
        </div>

        {/* Center: Interactive Horizontal Scrubber Track */}
        <div className="relative flex-1 px-1 sm:px-4">
          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="Timeline chapter scrubber"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(clampedProgress * 100)}
            onPointerDown={(e) => {
              isDraggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              handleTrackPointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDraggingRef.current) return;
              handleTrackPointer(e.clientX);
            }}
            onPointerUp={(e) => {
              isDraggingRef.current = false;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
            onPointerCancel={() => {
              isDraggingRef.current = false;
            }}
            className="relative h-9 w-full cursor-pointer select-none touch-none"
          >
            {/* Base horizontal line */}
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-2.5 h-[1px] bg-[var(--scrubber-track)]"
            />

            {/* Filled progress segment */}
            <div
              ref={fillRef}
              aria-hidden="true"
              className="absolute bottom-[9.5px] left-0 h-[2px] bg-violet/80"
              style={{ width: `${playheadPct}%` }}
            />

            {/* Electric-violet playhead line */}
            <div
              ref={playheadRef}
              aria-hidden="true"
              className="pointer-events-none absolute bottom-1 h-4 w-[2px] -translate-x-1/2 rounded-full bg-violet shadow-[0_0_8px_var(--violet)]"
              style={{ left: `${playheadPct}%` }}
            >
              <span className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-violet" />
            </div>

            {/* 7 Chapter Diamond Markers */}
            {SECTIONS.map((sec, idx) => {
              const leftPct = (MARKER_POSITIONS[idx] ?? 0.5) * 100;
              const isActive = sec.id === activeSection;
              return (
                <button
                  key={sec.id}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onNavigateSection(sec.id);
                  }}
                  onPointerDown={(e) => e.stopPropagation()}
                  aria-label={`Jump to ${sec.index} ${sec.label}`}
                  className="group absolute bottom-0 flex -translate-x-1/2 flex-col items-center pb-[6.5px] cursor-pointer"
                  style={{ left: `${leftPct}%` }}
                >
                  <span
                    className={`mb-2 font-mono text-[9px] sm:text-[10px] tracking-[0.12em] uppercase transition-colors ${
                      isActive
                        ? "font-semibold text-ink-strong"
                        : "hidden md:inline text-muted group-hover:text-ink"
                    }`}
                  >
                    {SECTION_SHORT_LABELS[sec.id]}
                  </span>
                  <span
                    className={`block h-2 w-2 rotate-45 transition-all ${
                      isActive
                        ? "scale-110 bg-violet ring-2 ring-violet/30"
                        : "border border-muted-soft bg-bg-studio group-hover:border-ink group-hover:scale-110"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: DAY · DUSK · NIGHT Theme Switcher */}
        <div className="shrink-0">
          <div className="sm:hidden">
            <ThemeSwitcher
              theme={theme}
              onChange={onThemeChange}
              compact
            />
          </div>
          <div className="hidden sm:block">
            <ThemeSwitcher
              theme={theme}
              onChange={onThemeChange}
            />
          </div>
        </div>
      </div>
    </footer>
  );
});
