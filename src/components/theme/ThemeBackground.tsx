"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/context/ThemeProvider";
import { themeBackgrounds, type ThemeBackgroundChar } from "@/lib/theme-backgrounds";
import type { ThemeId } from "@/lib/types";

interface ThemeBackgroundProps {
  /** Compact mode for theme selector cards */
  compact?: boolean;
  characters?: ThemeBackgroundChar[];
  themeId?: ThemeId;
}

function BackgroundCharacter({ char, compact }: { char: ThemeBackgroundChar; compact?: boolean }) {
  return (
    <motion.span
      aria-hidden
      className="pointer-events-none absolute select-none leading-none"
      style={{
        top: char.top,
        left: char.left,
        right: char.right,
        bottom: char.bottom,
        fontSize: `${compact ? char.size * 0.38 : char.size}rem`,
        opacity: compact ? Math.min(char.opacity * 2.2, 0.45) : char.opacity,
        rotate: char.rotate ?? 0,
      }}
      animate={{
        y: [0, compact ? -3 : -12, 0],
        rotate: [(char.rotate ?? 0) - 4, (char.rotate ?? 0) + 4, (char.rotate ?? 0) - 4],
      }}
      transition={{
        duration: compact ? 2.5 : 5 + (char.delay ?? 0),
        repeat: Infinity,
        ease: "easeInOut",
        delay: char.delay ?? 0,
      }}
    >
      {char.emoji}
    </motion.span>
  );
}

export function ThemeBackground({ compact, characters, themeId: themeIdProp }: ThemeBackgroundProps) {
  const { themeId: activeThemeId } = useTheme();
  const themeId = themeIdProp ?? activeThemeId;
  const chars = characters ?? themeBackgrounds[themeId] ?? [];

  if (chars.length === 0) return null;

  return (
    <div
      className={`pointer-events-none overflow-hidden ${compact ? "absolute inset-0" : "fixed inset-0 -z-10"}`}
      aria-hidden
    >
      {!compact && (
        <div className="absolute inset-0 bg-[var(--color-bg)]" />
      )}
      {chars.map((char, i) => (
        <BackgroundCharacter key={`${themeId}-${char.emoji}-${i}`} char={char} compact={compact} />
      ))}
      {!compact && (
        <div
          className="absolute inset-0"
          style={{ background: "var(--color-gradient)", opacity: 0.4 }}
        />
      )}
    </div>
  );
}

/** Standalone preview for theme cards (no ThemeProvider dependency on active theme) */
export function ThemeCardBackground({ themeId }: { themeId: ThemeId }) {
  const chars = themeBackgrounds[themeId] ?? [];
  if (chars.length === 0) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {chars.slice(0, 3).map((char, i) => (
        <BackgroundCharacter key={`${themeId}-preview-${i}`} char={char} compact />
      ))}
    </div>
  );
}
