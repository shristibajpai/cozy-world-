"use client";

import { motion } from "framer-motion";
import { Mascot, type MascotId } from "./Mascot";

interface LoadingMascotProps {
  message?: string;
  mascot?: MascotId;
}

export function LoadingMascot({ message = "Loading...", mascot = "potato" }: LoadingMascotProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col items-center gap-4 p-8 text-center"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        <Mascot id={mascot} size="lg" animate={false} />
      </motion.div>
      <p className="text-sm font-medium text-[var(--color-text-muted)]">{message}</p>
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="h-2 w-2 rounded-full bg-[var(--color-accent)]"
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
