"use client";

import { useState } from "react";
import { useApp } from "@/context/AppProvider";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { GameId } from "@/lib/types";
import { LEADERBOARD_SEED } from "@/lib/games";

interface GameLobbyProps {
  gameId: GameId;
  gameTitle: string;
}

export function GameLobby({ gameId, gameTitle }: GameLobbyProps) {
  const { createGameRoom, joinGameRoom, state } = useApp();
  const [roomCode, setRoomCode] = useState("");
  const [createdCode, setCreatedCode] = useState("");
  const [error, setError] = useState("");

  return (
    <div className="mb-4 space-y-3">
      <Card>
        <h3 className="font-bold">🎮 {gameTitle} — Multiplayer</h3>
        <Button className="mt-2 w-full" onClick={() => setCreatedCode(createGameRoom(gameId))}>
          Create Room
        </Button>
        {createdCode && (
          <p className="mt-2 rounded-2xl bg-[var(--color-accent-soft)] p-3 text-center text-sm">
            Room Code: <strong>{createdCode}</strong> — Share with friends!
          </p>
        )}
        <div className="mt-3 flex gap-2">
          <Input placeholder="Enter room code" value={roomCode} onChange={(e) => setRoomCode(e.target.value.toUpperCase())} />
          <Button variant="secondary" onClick={() => {
            const r = joinGameRoom(roomCode);
            if (!r.ok) setError(r.error ?? "Failed");
            else setError("");
          }}>Join</Button>
        </div>
        {error && <p className="text-xs text-red-500">{error}</p>}
        {state.gameRooms.length > 0 && (
          <p className="mt-2 text-xs text-[var(--color-text-muted)]">{state.gameRooms.length} active room(s)</p>
        )}
      </Card>

      <Card>
        <h3 className="mb-2 font-bold">🏆 Leaderboard</h3>
        {LEADERBOARD_SEED.map((entry, i) => (
          <div key={i} className="flex items-center justify-between py-1 text-sm">
            <span>{entry.avatar} {entry.name}</span>
            <span className="font-bold text-[var(--color-accent)]">{entry.score}</span>
          </div>
        ))}
      </Card>
    </div>
  );
}
