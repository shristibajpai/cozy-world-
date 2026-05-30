"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Potato } from "@/components/mascots/Potato";
import { Bamboo } from "@/components/mascots/Bamboo";

type Character = "potato" | "bamboo";

const outfits = {
  hat: ["🎩", "👒", "🧢", "👑", "🎀", "❌"],
  accessory: ["🕶️", "💎", "🌸", "🎸", "📷", "❌"],
  outfit: ["👗", "🦺", "🧥", "👘", "🩱", "❌"],
};

export function DressUpGame() {
  const [character, setCharacter] = useState<Character>("potato");
  const [hat, setHat] = useState("❌");
  const [accessory, setAccessory] = useState("❌");
  const [outfit, setOutfit] = useState("❌");

  return (
    <Card>
      <div className="mb-4 flex justify-center gap-2">
        {(["potato", "bamboo"] as const).map((c) => (
          <Button
            key={c}
            variant={character === c ? "primary" : "secondary"}
            size="sm"
            onClick={() => setCharacter(c)}
          >
            {c === "potato" ? "🥔 Potato" : "🎋 Bamboo"}
          </Button>
        ))}
      </div>

      <div className="relative mx-auto flex h-48 w-48 flex-col items-center justify-center rounded-full bg-[var(--color-accent-soft)]">
        <span className="absolute -top-2 text-3xl">{hat !== "❌" ? hat : ""}</span>
        <span className="absolute top-8 text-2xl">{accessory !== "❌" ? accessory : ""}</span>
        {character === "potato" ? <Potato size="lg" animate /> : <Bamboo size="lg" animate />}
        <span className="absolute bottom-4 text-3xl">{outfit !== "❌" ? outfit : ""}</span>
      </div>

      {(
        [
          ["Hat", outfits.hat, hat, setHat],
          ["Accessory", outfits.accessory, accessory, setAccessory],
          ["Outfit", outfits.outfit, outfit, setOutfit],
        ] as const
      ).map(([label, options, value, setter]) => (
        <div key={label} className="mt-4">
          <p className="mb-2 text-xs font-semibold text-[var(--color-text-muted)]">{label}</p>
          <div className="flex flex-wrap gap-2">
            {options.map((opt) => (
              <button
                key={opt}
                onClick={() => setter(opt)}
                className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg transition ${
                  value === opt
                    ? "bg-[var(--color-accent)] ring-2 ring-[var(--color-accent)]"
                    : "bg-[var(--color-surface-alt)]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      ))}

      <Button
        variant="secondary"
        className="mt-4 w-full"
        onClick={() => {
          setHat("❌");
          setAccessory("❌");
          setOutfit("❌");
        }}
      >
        Reset outfit
      </Button>
    </Card>
  );
}
