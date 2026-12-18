"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import type { ThemeMode } from "@/types/portfolio";

const THEME_STORAGE_KEY = "kb-studio-theme";
const THEME_EVENT = "kb-theme-change";

function isThemeMode(value: string | null | undefined): value is ThemeMode {
  return value === "day" || value === "dusk" || value === "night";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getSnapshot(): ThemeMode {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isThemeMode(saved)) return saved;
  } catch {
    // Ignore storage access errors
  }
  return "day";
}

function getServerSnapshot(): ThemeMode {
  return "day";
}

export function useStudioTheme() {
  const theme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const setTheme = useCallback((nextTheme: ThemeMode) => {
    document.documentElement.dataset.theme = nextTheme;
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return [theme, setTheme] as const;
}
