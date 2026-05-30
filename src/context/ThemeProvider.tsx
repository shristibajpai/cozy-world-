"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { themes, defaultThemeId, type AppTheme } from "@/lib/themes";
import type { ThemeId } from "@/lib/types";
import { loadState, saveState } from "@/lib/storage";

interface ThemeContextValue {
  themeId: ThemeId;
  theme: AppTheme;
  setThemeId: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [themeId, setThemeIdState] = useState<ThemeId>(defaultThemeId);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const state = loadState();
    setThemeIdState(state.themeId);
    setMounted(true);
  }, []);

  const setThemeId = useCallback((id: ThemeId) => {
    setThemeIdState(id);
    const state = loadState();
    saveState({ ...state, themeId: id });
  }, []);

  const theme = themes[themeId];

  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    root.style.setProperty("--color-bg", theme.bg);
    root.style.setProperty("--color-surface", theme.surface);
    root.style.setProperty("--color-surface-alt", theme.surfaceAlt);
    root.style.setProperty("--color-text", theme.text);
    root.style.setProperty("--color-text-muted", theme.textMuted);
    root.style.setProperty("--color-accent", theme.accent);
    root.style.setProperty("--color-accent-soft", theme.accentSoft);
    root.style.setProperty("--color-border", theme.border);
    root.style.setProperty("--color-gradient", theme.gradient);
    root.style.setProperty("--color-potato", theme.mascotPotato);
    root.style.setProperty("--color-bamboo", theme.mascotBamboo);
    root.style.setProperty("--color-chat-me", theme.chatBubbleMe);
    root.style.setProperty("--color-chat-other", theme.chatBubbleOther);
  }, [theme, mounted]);

  const value = useMemo(
    () => ({ themeId, theme, setThemeId }),
    [themeId, theme, setThemeId]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
