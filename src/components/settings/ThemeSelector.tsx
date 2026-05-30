"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeProvider";
import { useApp } from "@/context/AppProvider";
import { themeList, themeCategories } from "@/lib/themes";
import { THEME_COSTS } from "@/lib/rewards";
import { ThemeCardBackground } from "@/components/theme/ThemeBackground";
import type { ThemeId } from "@/lib/types";

export function ThemeSelector() {
  const { themeId, setThemeId } = useTheme();
  const { state, spendCoins, unlockTheme } = useApp();

  const selectTheme = (id: ThemeId) => {
    const cost = THEME_COSTS[id] ?? 0;
    const unlocked = state.unlockedThemes.includes(id);
    if (!unlocked && cost > 0) {
      if (state.focusCoins < cost) return;
      spendCoins(cost);
      unlockTheme(id);
    }
    setThemeId(id);
  };

  return (
    <div className="space-y-6">
      {themeCategories.map((cat) => {
        const items = themeList.filter((t) => t.category === cat.id);
        if (items.length === 0) return null;
        return (
          <div key={cat.id}>
            <h3 className="mb-3 text-sm font-bold">{cat.emoji} {cat.label}</h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {items.map((theme) => {
                const cost = THEME_COSTS[theme.id] ?? 0;
                const unlocked = state.unlockedThemes.includes(theme.id) || cost === 0;
                return (
                  <motion.button key={theme.id} whileTap={{ scale: 0.97 }} onClick={() => selectTheme(theme.id)}
                    className={`relative overflow-hidden rounded-3xl border-2 text-left ${themeId === theme.id ? "border-[var(--color-accent)] shadow-md" : "border-[var(--color-border)]"}`}>
                    <div className="relative h-20" style={{ background: theme.gradient }}>
                      <ThemeCardBackground themeId={theme.id} />
                    </div>
                    <div className="bg-[var(--color-surface)] p-3">
                      <p className="text-sm font-semibold">{theme.emoji} {theme.name}</p>
                      {themeId === theme.id && <p className="text-xs text-[var(--color-accent)]">Active ✨</p>}
                      {!unlocked && cost > 0 && <p className="text-xs text-amber-600">🪙 {cost} to unlock</p>}
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
