"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppProvider";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { CoinBadge } from "@/components/rewards/CoinBadge";

export function StudyRoomView({ roomId }: { roomId: string }) {
  const { state, getUser, updateStudyRoom, addStudyGoal, toggleStudyGoal, addStudyNote } = useApp();
  const room = state.studyRooms.find((r) => r.id === roomId);
  const [goalText, setGoalText] = useState("");
  const [noteText, setNoteText] = useState("");
  const [timerLeft, setTimerLeft] = useState(0);

  useEffect(() => {
    if (!room?.pomodoroActive || !room.pomodoroStartedAt) return;
    const end = new Date(room.pomodoroStartedAt).getTime() + room.pomodoroMinutes * 60000;
    const tick = () => {
      const left = Math.max(0, Math.floor((end - Date.now()) / 1000));
      setTimerLeft(left);
      if (left === 0) updateStudyRoom(roomId, { pomodoroActive: false });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [room, roomId, updateStudyRoom]);

  if (!room) return <p className="p-8 text-center">Room not found</p>;

  const startPomodoro = () => {
    updateStudyRoom(roomId, {
      pomodoroActive: true,
      pomodoroStartedAt: new Date().toISOString(),
      pomodoroMinutes: 25,
    });
  };

  const fmt = (s: number) => `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, "0")}`;

  return (
    <div className="space-y-4 px-4 py-4">
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-bold">{room.name}</h2>
            <p className="text-xs text-[var(--color-text-muted)]">Code: {room.code}</p>
          </div>
          <CoinBadge />
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {room.memberIds.map((id) => {
            const u = getUser(id);
            return u ? <span key={id} className="rounded-full bg-[var(--color-accent-soft)] px-2 py-1 text-xs">{u.avatar} {u.name}</span> : null;
          })}
        </div>
      </Card>

      <Card>
        <h3 className="mb-2 font-bold">🍅 Pomodoro</h3>
        <p className="text-4xl font-bold text-[var(--color-accent)]">{room.pomodoroActive ? fmt(timerLeft) : "25:00"}</p>
        <div className="mt-3 flex gap-2">
          <Button size="sm" onClick={startPomodoro} disabled={room.pomodoroActive}>Start</Button>
          <Button size="sm" variant="secondary" onClick={() => updateStudyRoom(roomId, { focusMode: !room.focusMode })}>
            {room.focusMode ? "🔕 Focus On" : "Focus Mode"}
          </Button>
        </div>
      </Card>

      <Card>
        <h3 className="mb-2 font-bold">🎯 Goals</h3>
        {room.goals.map((g) => (
          <label key={g.id} className="flex items-center gap-2 py-1">
            <input type="checkbox" checked={g.completed} onChange={() => toggleStudyGoal(roomId, g.id)} />
            <span className={g.completed ? "line-through opacity-60" : ""}>{g.text}</span>
          </label>
        ))}
        <div className="mt-2 flex gap-2">
          <Input placeholder="New goal..." value={goalText} onChange={(e) => setGoalText(e.target.value)} />
          <Button size="sm" onClick={() => { if (goalText.trim()) { addStudyGoal(roomId, goalText.trim()); setGoalText(""); } }}>Add</Button>
        </div>
      </Card>

      <Card>
        <h3 className="mb-2 font-bold">📝 Notes</h3>
        {room.notes.map((n) => {
          const u = getUser(n.authorId);
          return <div key={n.id} className="mb-2 rounded-2xl bg-[var(--color-surface-alt)] p-2 text-sm"><span className="font-semibold">{u?.name}: </span>{n.content}</div>;
        })}
        <div className="flex gap-2">
          <Input placeholder="Add note..." value={noteText} onChange={(e) => setNoteText(e.target.value)} />
          <Button size="sm" onClick={() => { if (noteText.trim()) { addStudyNote(roomId, noteText.trim()); setNoteText(""); } }}>Add</Button>
        </div>
      </Card>

      <Link href="/calls?mode=study">
        <Button variant="secondary" className="w-full">📹 Study Call</Button>
      </Link>
    </div>
  );
}
