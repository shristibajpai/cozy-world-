"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export function ArcadeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [playing, setPlaying] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const stateRef = useRef({
    playerX: 140,
    bullets: [] as { x: number; y: number }[],
    enemies: [] as { x: number; y: number }[],
  });

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const w = canvas.width;
    const h = canvas.height;
    const s = stateRef.current;

    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, "#EBF8FF");
    grad.addColorStop(1, "#E9D8FD");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    ctx.font = "24px serif";
    ctx.fillText("🎋", s.playerX, h - 20);

    s.bullets.forEach((b) => {
      ctx.fillStyle = "#F687B3";
      ctx.fillRect(b.x, b.y, 4, 10);
    });

    s.enemies.forEach((e) => {
      ctx.font = "20px serif";
      ctx.fillText("👾", e.x, e.y);
    });
  }, []);

  const reset = () => {
    stateRef.current = { playerX: 140, bullets: [], enemies: [] };
    setScore(0);
    setLives(3);
    setGameOver(false);
    setPlaying(true);
  };

  useEffect(() => {
    if (!playing || gameOver) return;

    const loop = setInterval(() => {
      const s = stateRef.current;
      const canvas = canvasRef.current;
      if (!canvas) return;

      s.bullets = s.bullets.map((b) => ({ ...b, y: b.y - 8 })).filter((b) => b.y > 0);

      if (Math.random() < 0.03) {
        s.enemies.push({ x: Math.random() * (canvas.width - 24), y: 0 });
      }

      s.enemies = s.enemies.map((e) => ({ ...e, y: e.y + 3 }));

      s.bullets.forEach((b) => {
        s.enemies = s.enemies.filter((e) => {
          if (Math.abs(b.x - e.x) < 20 && Math.abs(b.y - e.y) < 20) {
            setScore((sc) => sc + 10);
            return false;
          }
          return true;
        });
      });

      s.enemies.forEach((e) => {
        if (e.y > canvas.height - 40 && Math.abs(e.x - s.playerX) < 25) {
          setLives((l) => {
            const next = l - 1;
            if (next <= 0) {
              setGameOver(true);
              setPlaying(false);
            }
            return next;
          });
          e.y = -100;
        }
      });

      s.enemies = s.enemies.filter((e) => e.y < canvas.height);
      draw();
    }, 50);

    return () => clearInterval(loop);
  }, [playing, gameOver, draw]);

  const shoot = useCallback(() => {
    const s = stateRef.current;
    s.bullets.push({ x: s.playerX + 10, y: 360 });
    draw();
  }, [draw]);

  const move = useCallback((dir: -1 | 1) => {
    const s = stateRef.current;
    const canvas = canvasRef.current;
    if (!canvas) return;
    s.playerX = Math.max(0, Math.min(canvas.width - 24, s.playerX + dir * 25));
    draw();
  }, [draw]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") move(-1);
      if (e.key === "ArrowRight") move(1);
      if (e.key === " ") shoot();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [move, shoot]);

  return (
    <Card>
      <div className="mb-3 flex justify-between text-sm font-bold">
        <span>Score: {score}</span>
        <span>Lives: {"💚".repeat(lives)}{"🖤".repeat(Math.max(0, 3 - lives))}</span>
      </div>
      <canvas ref={canvasRef} width={320} height={400} className="mx-auto w-full rounded-2xl" />
      {!playing && (
        <Button className="mt-4 w-full" onClick={reset}>
          {gameOver ? "Play Again 👾" : "Start Arcade"}
        </Button>
      )}
      {playing && (
        <div className="mt-3 space-y-2">
          <div className="flex gap-2">
            <Button variant="secondary" className="flex-1" onClick={() => move(-1)}>
              ←
            </Button>
            <Button className="flex-1" onClick={shoot}>
              🔫 Fire
            </Button>
            <Button variant="secondary" className="flex-1" onClick={() => move(1)}>
              →
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
