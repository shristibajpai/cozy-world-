"use client";

import { motion } from "framer-motion";
import { Mascot } from "./Mascot";

interface MascotBubbleProps {
  message: string;
  mascot?: "potato" | "bamboo" | "bunny" | "panda" | "teddy" | "both";
}

export function MascotBubble({ message, mascot = "both" }: MascotBubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-start gap-3 rounded-3xl border border-[var(--color-border)] bg-[var(--color-accent-soft)]/50 p-4"
    >
      <div className="flex shrink-0 -space-x-2">
        {(mascot === "potato" || mascot === "both") && <Mascot id="potato" size="sm" animate={false} />}
        {(mascot === "bamboo" || mascot === "both") && <Mascot id="bamboo" size="sm" animate={false} />}
        {mascot === "bunny" && <Mascot id="bunny" size="sm" animate={false} />}
        {mascot === "panda" && <Mascot id="panda" size="sm" animate={false} />}
        {mascot === "teddy" && <Mascot id="teddy" size="sm" animate={false} />}
      </div>
      <p className="text-sm leading-relaxed text-[var(--color-text)]">{message}</p>
    </motion.div>
  );
}
