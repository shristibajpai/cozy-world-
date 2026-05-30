"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function CarRacingGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [playing, setPlaying] = useState(false);
  const stateRef = useRef({ carX: 150, obstacles: [] as { x: number; y: number }[], speed: 3 });

  const reset = () => {
    stateRef.current = { carX: 150, obstacles: [], speed: 3 };
    setScore(0);
    setGameOver(false);
    setPlaying(true);
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const s = stateRef.current;

    ctx.fillStyle = "#E9D8FD";
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = "#B794F6";
      ctx.fillRect(w / 2 - 2, (Date.now() / 10 + i * 40) % h, 4, 20);
    }

    ctx.font = "28px serif";
    ctx.fillText("🥔", s.carX, h - 30);

    s.obstacles.forEach((obs) => {
      ctx.font = "24px serif";
      ctx.fillText("🪨", obs.x, obs.y);
    });
  }, []);

  useEffect(() => {
    if (!playing || gameOver) return;

    const loop = setInterval(() => {
      const s = stateRef.current;
      const canvas = canvasRef.current;
      if (!canvas) return;

      if (Math.random() < 0.04) {
        s.obstacles.push({ x: Math.random() * (canvas.width - 30), y: 0 });
      }

      s.obstacles = s.obstacles
        .map((o) => ({ ...o, y: o.y + s.speed }))
        .filter((o) => o.y < canvas.height);

      s.obstacles.forEach((o) => {
        if (o.y > canvas.height - 60 && o.y < canvas.height - 20) {
          if (Math.abs(o.x - s.carX) < 25) {
            setGameOver(true);
            setPlaying(false);
          }
        }
      });

      setScore((sc) => {
        if ((sc + 1) % 100 === 0) s.speed += 0.3;
        return sc + 1;
      });
      draw();
    }, 50);

    return () => clearInterval(loop);
  }, [playing, gameOver, draw]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const s = stateRef.current;
      const canvas = canvasRef.current;
      if (!canvas) return;
      if (e.key === "ArrowLeft") s.carX = Math.max(10, s.carX - 20);
      if (e.key === "ArrowRight") s.carX = Math.min(canvas.width - 30, s.carX + 20);
      draw();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [draw]);

  const move = (dir: -1 | 1) => {
    const s = stateRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return;
    s.carX = Math.max(10, Math.min(canvas.width - 30, s.carX + dir * 30));
    draw();
  };

  return (
    <Card>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-bold">Score: {score}</span>
        <span className="text-xs text-[var(--color-text-muted)]">🥔 Potato Grand Prix</span>
      </div>
      <canvas ref={canvasRef} width={320} height={400} className="mx-auto w-full rounded-2xl" />
      {!playing && (
        <Button className="mt-4 w-full" onClick={reset}>
          {gameOver ? "Try Again 🏎️" : "Start Race"}
        </Button>
      )}
      {playing && (
        <div className="mt-3 flex gap-2">
          <Button variant="secondary" className="flex-1" onClick={() => move(-1)}>
            ← Left
          </Button>
          <Button variant="secondary" className="flex-1" onClick={() => move(1)}>
            Right →
          </Button>
        </div>
      )}
    </Card>
  );
}
