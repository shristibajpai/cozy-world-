"use client";

import { use } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { CarRacingGame } from "@/components/games/CarRacingGame";
import { PuzzleGame, MemoryGame } from "@/components/games/PuzzleMemoryGames";
import { DressUpGame } from "@/components/games/DressUpGame";
import { ArcadeGame } from "@/components/games/ArcadeGame";
import { Match3Game, LudoGame, FarmPetGame } from "@/components/games/ExtraGames";
import { GameLobby } from "@/components/games/GameLobby";
import { games } from "@/lib/games";
import type { GameId } from "@/lib/types";

const gameComponents: Partial<Record<GameId, React.ComponentType>> = {
  racing: CarRacingGame,
  "bike-racing": CarRacingGame,
  ludo: LudoGame,
  "team-ludo": LudoGame,
  carrom: LudoGame,
  "team-carrom": LudoGame,
  puzzle: PuzzleGame,
  memory: MemoryGame,
  match3: Match3Game,
  arcade: ArcadeGame,
  dressup: DressUpGame,
  "farm-pet": FarmPetGame,
};

export default function GamePage({ params }: { params: Promise<{ game: string }> }) {
  const { game: gameId } = use(params);
  const meta = games.find((g) => g.id === gameId);
  const GameComponent = gameComponents[gameId as GameId];

  if (!meta || !GameComponent) {
    return (
      <AppShell>
        <Header title="Game not found" backHref="/games" />
        <p className="p-8 text-center text-[var(--color-text-muted)]">This game doesn&apos;t exist.</p>
      </AppShell>
    );
  }

  return (
    <AppShell hideNav>
      <Header title={meta.title} subtitle={meta.description} backHref="/games" />
      <main className="mx-auto max-w-lg px-4 py-4">
        {meta.multiplayer && <GameLobby gameId={meta.id} gameTitle={meta.title} />}
        <GameComponent />
      </main>
    </AppShell>
  );
}
