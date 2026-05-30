"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { MascotBubble } from "@/components/mascots/MascotBubble";

export default function StudyPage() {
  const { state, createStudyRoom, joinStudyRoom } = useApp();
  const router = useRouter();
  const [joinCode, setJoinCode] = useState("");
  const [roomName, setRoomName] = useState("");
  const [error, setError] = useState("");

  return (
    <AppShell>
      <Header title="Study Rooms" subtitle="Focus together 📚" showMascots />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        <MascotBubble mascot="panda" message="Create a cozy study room and earn Focus Coins! 🍅" />

        <Card>
          <h3 className="font-bold">Create Room</h3>
          <Input className="mt-2" placeholder="Room name" value={roomName} onChange={(e) => setRoomName(e.target.value)} />
          <Button className="mt-2 w-full" disabled={!roomName.trim()} onClick={() => {
            const id = createStudyRoom(roomName.trim(), false);
            router.push(`/study/${id}`);
          }}>Create 📚</Button>
        </Card>

        <Card>
          <h3 className="font-bold">Join with Code</h3>
          <Input className="mt-2" placeholder="Room code" value={joinCode} onChange={(e) => setJoinCode(e.target.value.toUpperCase())} />
          <Button className="mt-2 w-full" variant="secondary" onClick={() => {
            const r = joinStudyRoom(joinCode);
            if (r.ok && r.roomId) router.push(`/study/${r.roomId}`);
            else setError(r.error ?? "Failed");
          }}>Join</Button>
          {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
        </Card>

        <div className="space-y-2">
          {state.studyRooms.map((room) => (
            <motion.div key={room.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Link href={`/study/${room.id}`}>
                <Card className="transition hover:bg-[var(--color-accent-soft)]/20 active:scale-[0.99]">
                  <p className="font-semibold">{room.name}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">{room.memberIds.length} members · {room.code}</p>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </main>
    </AppShell>
  );
}
