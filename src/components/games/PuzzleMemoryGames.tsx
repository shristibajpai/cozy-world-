"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const EMOJIS = ["🥔", "🎋", "💜", "⭐", "🌸", "🍑", "🌿", "☁️"];
const SIZE = 4;

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function createBoard(): (string | null)[] {
  const pairs = shuffle(EMOJIS.slice(0, SIZE)).flatMap((e) => [e, e]);
  return shuffle(pairs);
}

export function PuzzleGame() {
  const [tiles, setTiles] = useState<(string | null)[]>(() => {
    const nums = Array.from({ length: 8 }, (_, i) => String(i + 1));
    nums.push("");
    return shuffle(nums);
  });
  const emptyIdx = tiles.indexOf("");

  const move = (idx: number) => {
    const row = Math.floor(idx / 3);
    const col = idx % 3;
    const eRow = Math.floor(emptyIdx / 3);
    const eCol = emptyIdx % 3;
    const adjacent =
      (Math.abs(row - eRow) === 1 && col === eCol) ||
      (Math.abs(col - eCol) === 1 && row === eRow);
    if (!adjacent) return;
    const next = [...tiles];
    [next[idx], next[emptyIdx]] = [next[emptyIdx], next[idx]];
    setTiles(next);
  };

  const solved = tiles.every((t, i) => t === String(i + 1) || (i === 8 && t === ""));

  return (
    <Card>
      <p className="mb-3 text-center text-sm text-[var(--color-text-muted)]">
        🎋 Slide tiles to order 1–8
      </p>
      <div className="mx-auto grid w-fit grid-cols-3 gap-2">
        {tiles.map((tile, idx) => (
          <button
            key={idx}
            onClick={() => move(idx)}
            className={`flex h-20 w-20 items-center justify-center rounded-2xl text-xl font-bold transition ${
              tile === ""
                ? "bg-[var(--color-surface-alt)]"
                : "bg-[var(--color-accent-soft)] text-[var(--color-text)] active:scale-95"
            }`}
          >
            {tile === "" ? "" : tile}
          </button>
        ))}
      </div>
      {solved && (
        <p className="mt-4 text-center font-bold text-[var(--color-accent)]">
          Bamboo is proud! 🎋✨
        </p>
      )}
      <Button
        variant="secondary"
        className="mt-4 w-full"
        onClick={() => {
          const nums = Array.from({ length: 8 }, (_, i) => String(i + 1));
          nums.push("");
          setTiles(shuffle(nums));
        }}
      >
        Shuffle
      </Button>
    </Card>
  );
}

export function MemoryGame() {
  const [cards, setCards] = useState(() =>
    createBoard().map((emoji, i) => ({ id: i, emoji, flipped: false, matched: false }))
  );
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);

  const flip = (id: number) => {
    const card = cards[id];
    if (card.flipped || card.matched || selected.length >= 2) return;

    const next = cards.map((c) => (c.id === id ? { ...c, flipped: true } : c));
    setCards(next);
    const newSelected = [...selected, id];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setMoves((m) => m + 1);
      const [a, b] = newSelected;
      if (next[a].emoji === next[b].emoji) {
        setTimeout(() => {
          setCards((cs) =>
            cs.map((c) =>
              c.id === a || c.id === b ? { ...c, matched: true } : c
            )
          );
          setSelected([]);
        }, 400);
      } else {
        setTimeout(() => {
          setCards((cs) =>
            cs.map((c) =>
              c.id === a || c.id === b ? { ...c, flipped: false } : c
            )
          );
          setSelected([]);
        }, 800);
      }
    }
  };

  const allMatched = cards.every((c) => c.matched);

  return (
    <Card>
      <div className="mb-3 flex justify-between text-sm">
        <span>Moves: {moves}</span>
        <span className="text-[var(--color-text-muted)]">🥔 Match pairs</span>
      </div>
      <div className="grid grid-cols-4 gap-2">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => flip(card.id)}
            className={`flex h-16 items-center justify-center rounded-2xl text-2xl transition ${
              card.flipped || card.matched
                ? "bg-[var(--color-accent-soft)]"
                : "bg-[var(--color-border)]"
            } ${card.matched ? "opacity-60" : "active:scale-95"}`}
          >
            {card.flipped || card.matched ? card.emoji : "?"}
          </button>
        ))}
      </div>
      {allMatched && (
        <p className="mt-4 text-center font-bold text-[var(--color-accent)]">
          Potato celebrates! 🥔🎉
        </p>
      )}
      <Button
        variant="secondary"
        className="mt-4 w-full"
        onClick={() => {
          setCards(
            createBoard().map((emoji, i) => ({
              id: i,
              emoji,
              flipped: false,
              matched: false,
            }))
          );
          setSelected([]);
          setMoves(0);
        }}
      >
        New Game
      </Button>
    </Card>
  );
}
