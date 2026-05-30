"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { games } from "@/lib/games";
import { Card } from "@/components/ui/Card";
import { Mascot } from "@/components/mascots/Mascot";

export function GameGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {games.map((game, i) => (
        <motion.div key={game.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
          <Link href={`/games/${game.id}`}>
            <Card className="group relative overflow-hidden transition hover:shadow-md active:scale-[0.98]">
              <div className="absolute -right-2 -top-2 opacity-20 group-hover:opacity-40">
                <Mascot id={game.mascot} size="md" animate={false} />
              </div>
              <span className="text-3xl">{game.emoji}</span>
              <h3 className="mt-2 font-bold">{game.title}</h3>
              <p className="mt-1 text-xs text-[var(--color-text-muted)]">{game.description}</p>
              <div className="mt-2 flex gap-2">
                {game.multiplayer && <span className="rounded-full bg-[var(--color-accent-soft)] px-2 py-0.5 text-[10px] font-bold">MULTIPLAYER</span>}
                <span className="text-[10px] text-[var(--color-text-muted)]">👥 {game.maxPlayers} max</span>
              </div>
              <span className="mt-2 inline-block text-sm font-semibold text-[var(--color-accent)]">Play →</span>
            </Card>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
