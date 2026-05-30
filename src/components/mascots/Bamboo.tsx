"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface BambooProps {
  size?: "sm" | "md" | "lg";
  animate?: boolean;
  className?: string;
}

export function Bamboo({ size = "md", animate = true, className }: BambooProps) {
  const sizes = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-6xl",
  };

  return (
    <motion.div
      className={cn("relative inline-block select-none", className)}
      animate={animate ? { rotate: [-2, 2, -2] } : undefined}
      transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
    >
      <div
        className={cn(
          "relative flex items-center justify-center rounded-full bg-[var(--color-bamboo)]/20 p-2",
          sizes[size]
        )}
      >
        <span className={sizes[size]} role="img" aria-label="Bamboo mascot">
          🎋
        </span>
        <span className="absolute -bottom-1 -right-1 text-xs">💚</span>
      </div>
    </motion.div>
  );
}
