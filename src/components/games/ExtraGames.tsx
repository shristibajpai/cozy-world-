"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const COLORS = ["🟣", "🔵", "🟢", "🟡", "🔴", "🩷"];
const SIZE = 6;

function createBoard(): string[][] {
  return Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => COLORS[Math.floor(Math.random() * COLORS.length)])
  );
}

function findMatches(board: string[][]): Set<string> {
  const matched = new Set<string>();
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE - 2; c++) {
      if (board[r][c] === board[r][c + 1] && board[r][c] === board[r][c + 2]) {
        matched.add(`${r},${c}`); matched.add(`${r},${c + 1}`); matched.add(`${r},${c + 2}`);
      }
    }
  }
  for (let c = 0; c < SIZE; c++) {
    for (let r = 0; r < SIZE - 2; r++) {
      if (board[r][c] === board[r + 1][c] && board[r][c] === board[r + 2][c]) {
        matched.add(`${r},${c}`); matched.add(`${r + 1},${c}`); matched.add(`${r + 2},${c}`);
      }
    }
  }
  return matched;
}

export function Match3Game() {
  const [board, setBoard] = useState(createBoard);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState<[number, number] | null>(null);

  const swap = (r1: number, c1: number, r2: number, c2: number) => {
    const next = board.map((row) => [...row]);
    [next[r1][c1], next[r2][c2]] = [next[r2][c2], next[r1][c1]];
    const matches = findMatches(next);
    if (matches.size > 0) {
      matches.forEach((key) => {
        const [r, c] = key.split(",").map(Number);
        next[r][c] = COLORS[Math.floor(Math.random() * COLORS.length)];
      });
      setScore((s) => s + matches.size * 10);
    }
    setBoard(next);
    setSelected(null);
  };

  const tap = (r: number, c: number) => {
    if (!selected) { setSelected([r, c]); return; }
    const [sr, sc] = selected;
    if (Math.abs(sr - r) + Math.abs(sc - c) === 1) swap(sr, sc, r, c);
    else setSelected([r, c]);
  };

  return (
    <Card>
      <p className="mb-2 text-center text-sm font-bold">Score: {score} 💎</p>
      <div className="mx-auto grid w-fit gap-1" style={{ gridTemplateColumns: `repeat(${SIZE}, 1fr)` }}>
        {board.map((row, r) => row.map((cell, c) => (
          <button key={`${r}-${c}`} onClick={() => tap(r, c)}
            className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${selected?.[0] === r && selected?.[1] === c ? "ring-2 ring-[var(--color-accent)]" : "bg-[var(--color-surface-alt)]"}`}>
            {cell}
          </button>
        )))}
      </div>
      <Button variant="secondary" className="mt-4 w-full" onClick={() => { setBoard(createBoard()); setScore(0); }}>New Game</Button>
    </Card>
  );
}

export function LudoGame() {
  const [pos, setPos] = useState([0, 0]);
  const [turn, setTurn] = useState(0);
  const roll = () => {
    const dice = Math.ceil(Math.random() * 6);
    setPos((p) => { const n = [...p]; n[turn] = Math.min(28, n[turn] + dice); return n; });
    setTurn((t) => (t + 1) % 2);
  };
  return (
    <Card>
      <p className="mb-3 text-center text-sm">🎲 2-Player Ludo — Player {turn + 1}&apos;s turn</p>
      <div className="flex justify-around text-center">
        <div><p className="text-2xl">🔴</p><p className="text-3xl font-bold">{pos[0]}</p></div>
        <div><p className="text-2xl">🔵</p><p className="text-3xl font-bold">{pos[1]}</p></div>
      </div>
      <Button className="mt-4 w-full" onClick={roll}>Roll Dice 🎲</Button>
      {pos.some((p) => p >= 28) && <p className="mt-2 text-center font-bold text-[var(--color-accent)]">Winner! 🎉 Rematch?</p>}
    </Card>
  );
}

export function FarmPetGame() {
  const [crops, setCrops] = useState([0, 0, 0]);
  const water = (i: number) => setCrops((c) => { const n = [...c]; n[i] = Math.min(3, n[i] + 1); return n; });
  const harvest = () => {
    setCrops([0, 0, 0]);
  };
  return (
    <Card>
      <p className="mb-3 text-center text-sm">🌾 Pet Farm — Water crops & harvest!</p>
      <div className="flex justify-around">
        {crops.map((level, i) => (
          <button key={i} onClick={() => water(i)} className="flex h-16 w-16 flex-col items-center justify-center rounded-2xl bg-green-100">
            <span className="text-2xl">{["🌱", "🌿", "🌻", "🌸"][level]}</span>
          </button>
        ))}
      </div>
      <Button className="mt-4 w-full" onClick={harvest} disabled={!crops.every((c) => c >= 3)}>Harvest 🧺</Button>
    </Card>
  );
}
