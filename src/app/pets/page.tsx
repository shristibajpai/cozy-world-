"use client";

import { useApp } from "@/context/AppProvider";
import { AppShell } from "@/components/layout/AppShell";
import { Header } from "@/components/layout/Header";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Mascot } from "@/components/mascots/Mascot";
import type { PetId } from "@/lib/types";

const PETS: { id: PetId; emoji: string; name: string }[] = [
  { id: "potato", emoji: "🥔", name: "Spud" },
  { id: "bamboo", emoji: "🎋", name: "Sprout" },
  { id: "bunny", emoji: "🐰", name: "Flopsy" },
  { id: "panda", emoji: "🐼", name: "Mochi" },
  { id: "hamster", emoji: "🐹", name: "Pippin" },
  { id: "otter", emoji: "🦦", name: "Splash" },
];

export default function PetsPage() {
  const { state, feedPet } = useApp();
  const pet = state.pet;

  return (
    <AppShell>
      <Header title="Virtual Pet" subtitle="Your cozy companion" backHref="/profile" />
      <main className="mx-auto max-w-lg space-y-4 px-4 py-4">
        <Card className="text-center">
          <div className="text-7xl">{PETS.find((p) => p.id === pet.id)?.emoji ?? "🐹"}</div>
          <h2 className="mt-2 text-xl font-bold">{pet.name}</h2>
          <p className="text-sm text-[var(--color-text-muted)]">Level {pet.level} · XP {pet.xp}/100</p>
          <div className="mt-4 space-y-2">
            <div><span className="text-xs">Hunger</span><div className="h-2 rounded-full bg-[var(--color-border)]"><div className="h-full rounded-full bg-orange-300" style={{ width: `${pet.hunger}%` }} /></div></div>
            <div><span className="text-xs">Happiness</span><div className="h-2 rounded-full bg-[var(--color-border)]"><div className="h-full rounded-full bg-pink-300" style={{ width: `${pet.happiness}%` }} /></div></div>
          </div>
          <Button className="mt-4" onClick={feedPet}>Feed 🍎 (free)</Button>
          {pet.accessories.length > 0 && <p className="mt-2 text-xs">Accessories: {pet.accessories.join(" ")}</p>}
        </Card>

        <Card>
          <h3 className="mb-2 font-bold">Choose Companion</h3>
          <div className="grid grid-cols-3 gap-2">
            {PETS.map((p) => (
              <div key={p.id} className={`rounded-2xl p-3 text-center ${pet.id === p.id ? "bg-[var(--color-accent-soft)] ring-2 ring-[var(--color-accent)]" : "bg-[var(--color-surface-alt)]"}`}>
                <span className="text-2xl">{p.emoji}</span>
                <p className="text-xs font-semibold">{p.name}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex justify-center gap-4">
          <Mascot id="potato" size="sm" />
          <Mascot id="bamboo" size="sm" />
        </div>
      </main>
    </AppShell>
  );
}
