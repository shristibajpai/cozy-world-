"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PotatoProps {
  size?: "sm" | "md" | "lg";
  animate?: boolean;
  className?: string;
}

export function Potato({ size = "md", animate = true, className }: PotatoProps) {
  const sizes = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-6xl",
  };

  return (
    <motion.div
      className={cn("relative inline-block select-none", className)}
      animate={animate ? { y: [0, -4, 0] } : undefined}
      transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
    >
      <div
        className={cn(
          "relative flex items-center justify-center rounded-full bg-[var(--color-potato)]/20 p-2",
          sizes[size]
        )}
      >
        <span className={sizes[size]} role="img" aria-label="Potato mascot">
          🥔
        </span>
        <span className="absolute -right-1 -top-1 text-xs">✨</span>
      </div>
    </motion.div>
  );
}
