"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type MascotId = "potato" | "bamboo" | "bunny" | "panda" | "teddy";

const MASCOTS: Record<MascotId, { emoji: string; label: string; color: string }> = {
  potato: { emoji: "🥔", label: "Potato", color: "var(--color-potato)" },
  bamboo: { emoji: "🎋", label: "Bamboo", color: "var(--color-bamboo)" },
  bunny: { emoji: "🐰", label: "Bunny", color: "#ED64A6" },
  panda: { emoji: "🐼", label: "Panda", color: "#48BB78" },
  teddy: { emoji: "🧸", label: "Teddy", color: "#DD6B20" },
};

interface MascotProps {
  id: MascotId;
  size?: "sm" | "md" | "lg";
  animate?: boolean;
  className?: string;
}

export function Mascot({ id, size = "md", animate = true, className }: MascotProps) {
  const m = MASCOTS[id];
  const sizes = { sm: "text-2xl p-1.5", md: "text-4xl p-2", lg: "text-6xl p-3" };

  return (
    <motion.div
      className={cn("relative inline-block select-none", className)}
      animate={animate ? { y: [0, -4, 0] } : undefined}
      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
      role="img"
      aria-label={`${m.label} mascot`}
    >
      <div
        className={cn("flex items-center justify-center rounded-full", sizes[size])}
        style={{ background: `${m.color}33` }}
      >
        {m.emoji}
      </div>
    </motion.div>
  );
}

export function getMascotEmoji(id: MascotId): string {
  return MASCOTS[id].emoji;
}
