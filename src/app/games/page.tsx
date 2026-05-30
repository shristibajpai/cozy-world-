"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { GameGrid } from "@/components/games/GameGrid";
import { MascotBubble } from "@/components/mascots/MascotBubble";
import { Card } from "@/components/ui/Card";
import { CoinBadge } from "@/components/rewards/CoinBadge";
import { LEADERBOARD_SEED } from "@/lib/games";

export default function GamesPage() {
  return (
    <AppShell>
      <Header title="Games Hub" subtitle="Play & earn Focus Coins 🎮" showMascots action={<CoinBadge />} />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        <MascotBubble mascot="both" message="Invite friends with room codes! Win coins, unlock skins & climb the leaderboard!" />
        <GameGrid />
        <Card>
          <h3 className="mb-2 font-bold">🏆 Top Players</h3>
          {LEADERBOARD_SEED.slice(0, 3).map((e, i) => (
            <div key={i} className="flex justify-between py-1 text-sm">
              <span>{["🥇", "🥈", "🥉"][i]} {e.avatar} {e.name}</span>
              <span className="font-bold">{e.score}</span>
            </div>
          ))}
        </Card>
      </main>
    </AppShell>
  );
}
