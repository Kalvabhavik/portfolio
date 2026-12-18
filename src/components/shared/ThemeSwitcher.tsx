"use client";

import type { ThemeMode } from "@/types/portfolio";

interface ThemeSwitcherProps {
  theme: ThemeMode;
  onChange: (theme: ThemeMode) => void;
  compact?: boolean;
  className?: string;
}

const THEMES: Array<{ id: ThemeMode; label: string }> = [
  { id: "day", label: "DAY" },
  { id: "dusk", label: "DUSK" },
  { id: "night", label: "NIGHT" },
];

export function ThemeSwitcher({
  theme,
  onChange,
  compact = false,
  className = "",
}: ThemeSwitcherProps) {
  return (
    <div
      role="group"
      aria-label="Studio lighting theme"
      className={`inline-flex items-center font-mono ${compact ? "gap-1.5 text-[10px]" : "gap-2 text-[11px]"} tracking-[0.12em] uppercase ${className}`}
    >
      {THEMES.map((item, idx) => {
        const isActive = theme === item.id;
        return (
          <span key={item.id} className="inline-flex items-center">
            {idx > 0 && (
              <span
                aria-hidden="true"
                className={`${compact ? "mr-1.5" : "mr-2"} text-muted-soft select-none`}
              >
                ·
              </span>
            )}
            <button
              type="button"
              onClick={() => onChange(item.id)}
              aria-pressed={isActive}
              className={`relative py-0.5 transition-colors cursor-pointer ${
                isActive
                  ? "font-semibold text-ink-strong"
                  : "text-muted hover:text-ink"
              }`}
            >
              {item.label}
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-violet transition-transform duration-200 origin-left ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </button>
          </span>
        );
      })}
    </div>
  );
}
